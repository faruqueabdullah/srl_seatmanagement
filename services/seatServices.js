import { createSeat, getAllSeats, getSeat, updateSeat } from "@/firebase/firestore/seats"

export const createNewSeat = async (seatData)=>{
  return await createSeat(seatData)
}

export const fetchOneSeat = async (seatId)=>{
  return await getSeat(seatId)
}

export const fetchAllSeats = async ()=>{
  return await getAllSeats()
}

export const updateSeatData = async (seatId, seatData)=>{
  return await updateSeat(seatId, seatData)
}