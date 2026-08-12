import app from "../config";
import { collection, doc, getDoc, getDocs, getFirestore, query, serverTimestamp, setDoc, updateDoc, where } from "firebase/firestore";


export const db = getFirestore(app)


// adding a member in the users collection of firebase firestore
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

// getting details of a loggedIn member from firestore
export const getUserDocument = async (uid) => {
  const snapshot = await getDoc(doc(db, "users", uid))
  if (!snapshot.exists()) return null
  return snapshot.data()
}

// getting all members data from firestore
export const getAllmembers = async () => {
  const membersData = []
  const q = query(collection(db, 'users'), where('role', '==', 'member'))
  const snapshot = await getDocs(q)
  snapshot.forEach((doc) => {
    const data = doc.data()
    membersData.push({
      ...data,
      createdAt: data.createdAt?.toDate?.().toISOString() ?? null,
      updatedAt: data.updatedAt?.toDate?.().toISOString() ?? null,
    })
  });
  return membersData
}

// updating member details\
export const updateMember = async (uid, data) => {
  await updateDoc(doc(db, "users", uid), {
    ...data,
    updatedAt: serverTimestamp(),
  })
}
