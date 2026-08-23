import { collection, doc, getDocs, query, serverTimestamp, setDoc, where } from "firebase/firestore"
import { db } from "./user"


// create booking
export const createBooking = async (bookingData) => {
  const bookingRef = doc(collection(db, 'bookings'))
  await setDoc(bookingRef, {
    ...bookingData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return ({
    id: bookingRef.id,
    ...bookingData
  })

}

// get active booking for a seat

export const getActiveSeatBookings = async (seatId) => {
  const q = query(collection(db, 'bookings'),
    where("seatId", "==", seatId),
    where("bookingStatus", "==", "active"))

  const snapshot = await getDocs(q)

  const bookings = []

  snapshot.forEach(doc => {
    bookings.push({
      id: doc.id,
      ...doc.data()
    })

  });

  return bookings
}

//