import { createBooking, getActiveSeatBookings } from "@/firebase/firestore/bookings";


export const createNewBooking = async (bookingData) => {
  return await createBooking(bookingData)
}

export const fetchActiveSeatBookings = async (seatId) => {
  return await getActiveSeatBookings(seatId)
}

export const initializeNewBooking = async (bookingData) => {
  // console.log(bookingData)
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookingData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to initialize booking");
  }

  return data;
};