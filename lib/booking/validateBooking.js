import { adminDb } from "@/firebase/admin/config";
import calculateBookingPrices from "@/lib/pricing/calculateBookingPrice";

export const validateBooking = async ({ userId, seatId, lockerId, selectedShifts, startDate, expiryDate }) => {
  try {
    // 1. Basic validation
    if (
      !userId ||
      !seatId ||
      !selectedShifts?.length ||
      !startDate ||
      !expiryDate
    ) {
      return (
        {
          success: false,
          message: "Required booking information is missing",
          status: 400
        }
      );
    }

    // 2. Check user
    const userRef = adminDb.collection("users").doc(userId);
    const userSnap = await userRef.get();

    if (!userSnap.exists) {
      return (
        {
          success: false,
          message: "User not found",
          status: 404
        }
      );
    }

    const userData = userSnap.data();

    if (!userData.isActive) {
      return (
        {
          success: false,
          message: "User account is inactive",
          status: 403
        }
      );
    }

    // 3. Check seat
    const seatRef = adminDb.collection("seats").doc(seatId);
    const seatSnap = await seatRef.get();

    if (!seatSnap.exists) {
      return (
        {
          success: false,
          message: "Seat not found",
          status: 404
        }
      );
    }

    const seatData = seatSnap.data();

    if (!seatData.isActive) {
      return (
        {
          success: false,
          message: "Seat is inactive",
          status: 400
        }
      );
    }

    // checking gender if seat is active
    if (
      seatData.gender &&
      userData.gender &&
      seatData.gender !== userData.gender
    ) {
      return {
        success: false,
        status: 400,
        message: "Seat is not available for this member",
      };
    }

    // 4. Check existing bookings for this seat
    const bookingsRef = adminDb.collection("bookings");

    const existingBookingsSnapshot = await bookingsRef
      .where("seatId", "==", seatId)
      .where("bookingStatus", "==", "active")
      .get();

    const requestedStart = new Date(startDate);
    const requestedExpiry = new Date(expiryDate);

    // checking for invalid dates

    if (isNaN(requestedStart.getTime()) || isNaN(requestedExpiry.getTime())) {
      return (
        {
          success: false,
          message: "Invalid booking dates",
          status: 400
        }
      );
    }

    if (requestedExpiry <= requestedStart) {
      return (
        {
          success: false,
          message: "Expiry date must be after the start date",
          status: 400
        }
      );
    }

    const hasConflict = existingBookingsSnapshot.docs.some((doc) => {
      const booking = doc.data();

      const existingStart = booking.startDate.toDate();
      const existingExpiry = booking.expiryDate.toDate();

      // Check date overlap
      const datesOverlap =
        requestedStart <= existingExpiry &&
        requestedExpiry >= existingStart;

      if (!datesOverlap) {
        return false;
      }

      // Check shift overlap
      const existingShifts = booking.selectedShifts || [];

      const shiftsOverlap = selectedShifts.some((shift) =>
        existingShifts.includes(shift)
      );

      return shiftsOverlap;
    });

    if (hasConflict) {
      return (
        {
          success: false,
          message:
            "This seat is already booked for the selected dates and shift.",
          status: 409
        }
      );
    }

    // 5. Check locker if one was selected
    let lockerData = null;

    if (lockerId) {
      const lockerRef = adminDb.collection("lockers").doc(lockerId);
      const lockerSnap = await lockerRef.get();

      // Locker must exist
      if (!lockerSnap.exists) {
        return (
          {
            success: false,
            message: "Locker not found",
            status: 404
          }
        );
      }

      lockerData = lockerSnap.data();

      // Locker must be active
      if (!lockerData.isActive) {
        return (
          {
            success: false,
            message: "Locker is inactive",
            status: 400
          }
        );
      }

      // Optional: check gender compatibility
      if (
        lockerData.gender &&
        userData.gender &&
        lockerData.gender !== userData.gender
      ) {
        return (
          {
            success: false,
            message: "Locker is not available for this member",
            status: 400
          }
        );
      }

      // 6. Check whether locker is already booked
      const lockerBookingsSnapshot = await adminDb
        .collection("bookings")
        .where("lockerId", "==", lockerId)
        .where("bookingStatus", "==", "active")
        .get();

      const lockerConflict = lockerBookingsSnapshot.docs.some((doc) => {
        const booking = doc.data();

        const existingStart = booking.startDate.toDate();
        const existingExpiry = booking.expiryDate.toDate();

        return (
          requestedStart <= existingExpiry &&
          requestedExpiry >= existingStart
        );
      });

      if (lockerConflict) {
        return (
          {
            success: false,
            message: "Locker is already booked for the selected dates.",
            status: 409
          }
        );
      }
    }
    // 7. calculating price

    const priceBreakdown = await calculateBookingPrices({
      selectedShifts,
      lockerId,
    });

    const {
      shifts,
      locker,
      discount,
      totalAmount,
    } = priceBreakdown;

    return ({
      success: true,
      data: {
        userData,
        seatData,
        lockerData,

        requestedStart,
        requestedExpiry,

        priceBreakdown: {
          shifts,
          locker,
          discount,
          totalAmount,
        }
      },
    })
  } catch (error) {
    console.log('Booking validation error:', error.message)
    return ({
      success: false,
      message: 'Booking validation failed',
      status: 500
    })
  }
}