import { firebaseLogin } from "@/firebase/auth"

export const loginUser = async (email, password) => {
  try {
    const loginUserDetails = await firebaseLogin(email, password)
    console.log(loginUserDetails)
  } catch (error) {
    console.log(error.message)
  }
}