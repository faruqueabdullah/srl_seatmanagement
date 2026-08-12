// app/api/admin/members/route.js

import { adminAuth, adminDb } from "@/firebase/admin/config";
import { FieldValue } from "firebase-admin/firestore";

export async function POST(request) {

  // 1. Get Authorization header
  try {

    const authHeader = request.headers.get("authorization");

    if (!authHeader?.startsWith("Bearer ")) {
      return Response.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }


    // 2. Extract ID token
    const idToken = authHeader.split("Bearer ")[1];

    // 3. Verify Firebase ID token

    const decodedToken = await adminAuth.verifyIdToken(idToken);

    const uid = decodedToken.uid;

    // 4. Get admin's Firestore document

    const adminDoc = await adminDb
      .collection("users")
      .doc(uid)
      .get();

    if (!adminDoc.exists) {
      return Response.json(
        {
          success: false,
          message: "User profile not found",
        },
        { status: 404 }
      );
    }

    const adminData = adminDoc.data();

    // 5. Check admin role

    if (adminData.role !== "admin") {
      return Response.json(
        {
          success: false,
          message: "Forbidden",
        },
        { status: 403 }
      );
    }

    // 6. Get member data
    const body = await request.json();
    const { name, email, phone, gender, password } = body;

    if (!name || !email || !phone || !gender || !password) {
      return Response.json(
        {
          success: false,
          message: "All fields are required",
        },
        { status: 400 },
      );
    }

    // 1. Create Firebase Authentication user
    const userRecord = await adminAuth.createUser({
      email,
      password,
      displayName: name,
    });

    // 2. Create Firestore user document
    await adminDb.collection("users").doc(userRecord.uid).set({
      uid: userRecord.uid,
      name,
      email,
      phone,
      gender,
      role: "member",
      isActive: true,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    return Response.json(
      {
        success: true,
        message: "Member created successfully",
        member: {
          uid: userRecord.uid,
          name,
          email,
          phone,
          gender,
          role: "member",
          isActive: true,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create member error:", error);

    return Response.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 },
    );
  }
}