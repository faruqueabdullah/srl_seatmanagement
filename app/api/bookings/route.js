import { NextResponse } from "next/server";
import { adminDb } from "@/firebase/admin/config";
import { FieldValue } from "firebase-admin/firestore";
import { validateBooking } from "@/lib/booking/validateBooking";

export async function POST(request) {
  console.log(request)
  try {
    const body = await request.json();

    const {
      userId,
      seatId,
      lockerId,
      selectedShifts,
      bookingSource,
      durationDays,
      startDate,
      expiryDate,
      paymentStatus,
      paymentMethod,
    } = body;

    if (!bookingSource || !durationDays) {
      return NextResponse.json(
        {
          success: false,
          message: "Required booking information is missing",
        },
        { status: 400 }
      );
    }
    const validation = await validateBooking({
      userId,
      seatId,
      lockerId,
      selectedShifts,
      startDate,
      expiryDate
    })

    if (!validation.success) {
      return NextResponse.json({
        success: false,
        message: validation.message
      },
        { status: validation.status })
    }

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

    // 8. Create booking ID
    const bookingRef = adminDb.collection("bookings").doc();

    // 9. Generate booking number
    const bookingNumber = `SRL-${new Date().getFullYear()}-${Date.now()}`;

    // 10. Create booking

    await bookingRef.set({
      bookingNumber,

      userId,
      seatId,
      lockerId: lockerId || null,

      plan: "monthly",
      durationDays,

      selectedShifts,

      bookingSource,

      startDate: requestedStart,
      expiryDate: requestedExpiry,

      bookingStatus: "active",

      paymentStatus: paymentStatus || "pending",
      paymentMethod: paymentMethod || null,

      totalAmount,

      priceBreakdown: {
        shifts,
        locker,
        discount,
      },

      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Booking created successfully",

        booking: {
          id: bookingRef.id,
          bookingNumber,
          userId,
          seatId,
          lockerId: lockerId || null,
          plan: "monthly",
          durationDays,
          selectedShifts,
          bookingSource,
          startDate,
          expiryDate,
          bookingStatus: "active",
          paymentStatus: paymentStatus || "pending",
          paymentMethod: paymentMethod || null,
          totalAmount,
          priceBreakdown: {
            shifts,
            locker,
            discount,
          },
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create booking error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create booking",
      },
      { status: 500 }
    );
  }
}