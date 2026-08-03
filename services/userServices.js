import { firebaseLogin, firebaseRegister } from "@/firebase/auth"
import { createUserDocument } from "@/firebase/fireStore"

export const registerUser = async (formData) => {
  try {
    const { name, email, phone, gender, password } = formData

    // adding user email and password in authentication
    const userCredentials = await firebaseRegister(email, password)

    const uid = userCredentials.user.uid

    // adding user details to firestore
    await createUserDocument(uid, { name, email, phone, gender })

    return userCredentials.user
  } catch (error) {
    console.log(error)
  }
}


