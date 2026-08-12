import app from "./config";
import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, getAuth,
  onAuthStateChanged
} from "firebase/auth";

export const auth = getAuth(app)

//register new user
export const firebaseRegister = async(email, password)=>{
 return await createUserWithEmailAndPassword(auth, email, password)
}

// login existing user
export const firebaseLogin = async(email, password)=>{
  return await signInWithEmailAndPassword(auth, email, password)
}

// logout user
export const firebaseLogout = async()=>{
  return await signOut(auth)
}

// check current user
export const observeAuthState = async (callback)=>{
  return await onAuthStateChanged(auth, callback)
}
