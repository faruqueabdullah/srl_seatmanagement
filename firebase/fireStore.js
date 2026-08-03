import app from "./config";
import { doc, getDoc, getFirestore, serverTimestamp, setDoc } from "firebase/firestore";


export const db = getFirestore(app)

export const createUserDocument = async (uid, userData) => {

  // console.log({uid, ...userData})
  await setDoc(doc(db, "users", uid), {
    uid,
    ...userData,
    role: "member",
    isActive: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  })
}

export const getUserDocument = async (uid) => {
  const snapshot = await getDoc(doc(db, "users", uid))
  if (!snapshot.exists()) return null
  return snapshot.data()
}
