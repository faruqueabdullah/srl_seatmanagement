import {
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "./user";


// Create a seat
export const createSeat = async (seatData) => {
  const seatRef = doc(collection(db, "seats"));

  await setDoc(seatRef, {
    ...seatData,
    isActive: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return {
    id: seatRef.id,
    ...seatData,
    isActive: true,
  };
};


// Get one seat
export const getSeat = async (seatId) => {
  const snapshot = await getDoc(
    doc(db, "seats", seatId)
  );

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
};


// Get all seats
export const getAllSeats = async () => {
  const seats = [];

  const snapshot = await getDocs(
    collection(db, "seats")
  );

  snapshot.forEach((doc) => {
    seats.push({
      id: doc.id,
      ...doc.data(),
    });
  });

  return seats;
};


// Update seat
export const updateSeat = async (seatId, data) => {
  await updateDoc(
    doc(db, "seats", seatId),
    {
      ...data,
      updatedAt: serverTimestamp(),
    }
  );
};