import { firebaseRegister } from "@/firebase/auth"
import { createUserDocument, getAllmembers, updateMember } from "@/firebase/firestore/user"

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

// getting all members data
export const fetchMembersData = async ()=>{
  return await getAllmembers()
}

// update a single member
export const updateUser = async (id, data)=>{
  await updateMember(id, data)
}


// calling API to create a new member
export const createMember = async (memberData, currentUser) => {
  const token = await currentUser.getIdToken();

  const response = await fetch("/api/admin/members", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(memberData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create member");
  }

  return data;
};
