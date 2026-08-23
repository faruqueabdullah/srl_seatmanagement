import { NextResponse } from "next/server";
import crypto from "crypto";
import razorpay from "@/lib/razorpay";
import { adminDb } from "@/firebase/admin/config";
import { FieldValue } from "firebase-admin/firestore";
import { validateBooking } from "@/lib/booking/validateBooking";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = body;

    // 1. Basic validation
    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Razorpay credentials required",
        },
        { status: 400 }
      );
    }

    // 2. Find payment document using Razorpay order ID
    const paymentsRef = adminDb.collection("payments");

    const paymentSnapshot = await paymentsRef
      .where("razorpayOrderId", "==", razorpay_order_id)
      .limit(1)
      .get();

    if (paymentSnapshot.empty) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment order not found",
        },
        { status: 404 }
      );
    }

    const paymentDoc = paymentSnapshot.docs[0];
    const paymentData = paymentDoc.data();


    // 4. Verify Razorpay signature
    const generatedSignature = crypto
      .createHmac(
        "sha256",
        process.env.RAZORPAY_KEY_SECRET
      )
      .update(
        `${razorpay_order_id}|${razorpay_payment_id}`
      )
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment verification failed",
        },
        { status: 400 }
      );
    }
    // Payment must be in created state
    if (paymentData.status !== "created") {
      return NextResponse.json(
        {
          success: false,
          message: `Payment cannot be processed. Current status: ${paymentData.status}`,
        },
        { status: 409 }
      );
    }

    // Check whether the payment order has expired
    const now = new Date();
    const expiresAt = paymentData.expiresAt.toDate();

    if (expiresAt <= now) {
      try {
        // Payment was successfully made through Razorpay,
        // but our booking order has expired.
        const refund = await razorpay.payments.refund(
          razorpay_payment_id,
          {
            amount: Math.round(paymentData.amount * 100),
            notes: {
              reason: "Payment received after booking order expired",
              orderId: razorpay_order_id,
            },
          }
        );

        // Mark payment as refunded
        await paymentDoc.ref.update({
          razorpayPaymentId: razorpay_payment_id,

          status: "refunded",

          refundId: refund.id,
          refundStatus: refund.status,

          refundReason:
            "Payment received after booking order expired",

          updatedAt: FieldValue.serverTimestamp(),
        });

        return NextResponse.json(
          {
            success: false,
            message:
              "Payment was successful, but the booking order had expired. Your payment has been refunded.",

            payment: {
              paymentId: razorpay_payment_id,
              orderId: razorpay_order_id,
              status: "refunded",
              refundId: refund.id,
            },
          },
          { status: 409 }
        );

      } catch (refundError) {
        console.error(
          "Expired payment refund failed:",
          refundError
        );

        // Payment succeeded but refund failed.
        // Keep track of it for manual/retry processing.
        await paymentDoc.ref.update({
          razorpayPaymentId: razorpay_payment_id,

          status: "refund_pending",

          refundReason:
            "Payment received after booking order expired",

          refundError: refundError.message,

          updatedAt: FieldValue.serverTimestamp(),
        });

        return NextResponse.json(
          {
            success: false,
            message:
              "Payment was successful, but the booking order had expired. Refund processing is pending.",

            paymentId: razorpay_payment_id,
            orderId: razorpay_order_id,
          },
          { status: 409 }
        );
      }
    }

    // 5. Extract booking information from payment document
    const {
      userId,
      seatId,
      lockerId,
      selectedShifts,
    } = paymentData;

    const startDate = paymentData.startDate.toDate();
    const expiryDate = paymentData.expiryDate.toDate();

    // 6. Validate booking AGAIN
    // This is important because the seat/locker
    // could have been booked while the user was paying.

    const validation = await validateBooking({
      userId,
      seatId,
      lockerId,
      selectedShifts,
      startDate,
      expiryDate,
    });

    if (!validation.success) {
      try {
        const refund = await razorpay.payments.refund(
          razorpay_payment_id,
          {
            amount: Math.round(paymentData.amount * 100),
            notes: {
              reason: "Booking unavailable after successful payment",
              orderId: razorpay_order_id,
            },
          }
        );

        await paymentDoc.ref.update({
          razorpayPaymentId: razorpay_payment_id,
          status: "refunded",

          refundId: refund.id,
          refundStatus: refund.status,

          refundReason:
            "Booking unavailable after successful payment",

          updatedAt: FieldValue.serverTimestamp(),
        });

        return NextResponse.json(
          {
            success: false,
            message:
              "Payment was successful, but the seat/locker became unavailable. Your payment has been refunded.",
            reason: validation.message,

            payment: {
              paymentId: razorpay_payment_id,
              orderId: razorpay_order_id,
              status: "refunded",
              refundId: refund.id,
            },
          },
          { status: 409 }
        );
      } catch (refundError) {
        console.error(
          "Refund failed:",
          refundError
        );

        await paymentDoc.ref.update({
          razorpayPaymentId: razorpay_payment_id,

          status: "refund_pending",

          refundReason:
            "Booking unavailable after successful payment",

          refundError: refundError.message,

          updatedAt: FieldValue.serverTimestamp(),
        });

        return NextResponse.json(
          {
            success: false,
            message:
              "Payment was successful, but the booking is unavailable. Refund processing is pending.",
            reason: validation.message,
            paymentId: razorpay_payment_id,
            orderId: razorpay_order_id,
          },
          { status: 409 }
        );
      }
    }

    // 7. Get validated data
    const {
      requestedStart,
      requestedExpiry,
      priceBreakdown,
    } = validation.data;

    const {
      shifts,
      locker,
      discount,
      totalAmount,
    } = priceBreakdown;

    // 8. Calculate duration
    const durationDays = 30

    // 9. Generate booking document reference
    const bookingRef = adminDb
      .collection("bookings")
      .doc();

    // 10. Generate booking number
    const bookingNumber = `SRL-${new Date().getFullYear()}-${Date.now()}`;

    // craete booking

    await adminDb.runTransaction(async (transaction) => {
      transaction.set(bookingRef, {
        bookingNumber,

        userId,
        seatId,
        lockerId: lockerId || null,

        plan: "monthly",
        durationDays,

        selectedShifts,

        bookingSource: "online",

        startDate: requestedStart,
        expiryDate: requestedExpiry,

        bookingStatus: "active",

        paymentStatus: "paid",
        paymentMethod: "razorpay",

        totalAmount,

        priceBreakdown: {
          shifts,
          locker,
          discount,
        },

        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      })

      transaction.update(paymentDoc.ref, {
        razorpayPaymentId: razorpay_payment_id,
        status: "paid",

        bookingId: bookingRef.id,
        bookingNumber,

        updatedAt: FieldValue.serverTimestamp(),
      })
    })

    // 13. Return success
    return NextResponse.json(
      {
        success: true,
        message: "Payment verified and booking created successfully",

        booking: {
          id: bookingRef.id,
          bookingNumber,
          userId,
          seatId,
          lockerId: lockerId || null,
          selectedShifts,
          startDate: requestedStart,
          expiryDate: requestedExpiry,
          totalAmount,
        },

        payment: {
          paymentId: razorpay_payment_id,
          orderId: razorpay_order_id,
          status: "paid",
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "Payment verification error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Payment verification failed",
      },
      { status: 500 }
    );
  }
}