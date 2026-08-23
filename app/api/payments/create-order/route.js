import { NextResponse } from "next/server";
import razorpay from "@/lib/razorpay";
import { validateBooking } from "@/lib/booking/validateBooking";
import { adminDb } from "@/firebase/admin/config";
import { FieldValue } from "firebase-admin/firestore";

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      userId,
      seatId,
      lockerId,
      selectedShifts,
      startDate,
    } = body;

    // Online bookings are always 30 days
    const requestedStartDate = new Date(startDate);

    if (isNaN(requestedStartDate.getTime())) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid start date",
        },
        { status: 400 }
      );
    }

    const requestedExpiryDate = new Date(requestedStartDate);
    requestedExpiryDate.setDate(requestedExpiryDate.getDate() + 30);

    const validation = await validateBooking({
      userId,
      seatId,
      lockerId,
      selectedShifts,
      startDate: requestedStartDate,
      expiryDate: requestedExpiryDate,
    });

    if (!validation.success) {
      return NextResponse.json({
        success: false,
        message: validation.message
      }, { status: validation.status, })
    }

    const { priceBreakdown, requestedStart, requestedExpiry } = validation.data
    const {
      shifts,
      locker,
      discount,
      totalAmount,
    } = priceBreakdown;

    // 3. Convert rupees to paise
    const amountInPaise = Math.round(totalAmount * 100);

    // 4. Create Razorpay order
    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: "INR",
      receipt: `SRL-${Date.now()}`,
    });

    //5. store the order details into firestore
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    const paymentRef = adminDb.collection('payments').doc()

    await paymentRef.set({
      razorpayOrderId: order.id,

      userId,
      seatId,
      lockerId: lockerId || null,

      selectedShifts,

      startDate: requestedStart,
      expiryDate: requestedExpiry,

      amount: totalAmount,

      priceBreakdown: {
        shifts,
        locker,
        discount,
      },

      status: "created",
      expiresAt,

      razorpayPaymentId: null,

      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    })

    // 5. Return order details
    return NextResponse.json(
      {
        success: true,
        order: {
          id: order.id,
          amount: order.amount,
          currency: order.currency,
        },
        priceBreakdown: {
          shifts,
          locker,
          discount,
          totalAmount,
        },
      },
      { status: 201 }
    );


  } catch (error) {
    console.error("Create Razorpay order error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create Razorpay order",
      },
      { status: 500 }
    );
  }
}