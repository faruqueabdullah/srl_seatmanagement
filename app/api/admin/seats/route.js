import { adminDb } from "@/firebase/admin/config";
import { FieldValue } from "firebase-admin/firestore";

export async function POST() {
  try {
    const batch = adminDb.batch();

    // Boys: B-01 → B-50
    for (let i = 1; i <= 50; i++) {
      const seatNumber = `B-${String(i).padStart(2, "0")}`;

      const seatRef = adminDb.collection("seats").doc(seatNumber);

      batch.set(
        seatRef,
        {
          seatNumber,
          gender: "male",
          cabin: "boys",
          isActive: true,
          createdAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );
    }

    // Girls: G-01 → G-50
    for (let i = 1; i <= 50; i++) {
      const seatNumber = `G-${String(i).padStart(2, "0")}`;

      const seatRef = adminDb.collection("seats").doc(seatNumber);

      batch.set(
        seatRef,
        {
          seatNumber,
          gender: "female",
          cabin: "girls",
          isActive: true,
          createdAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );
    }

    await batch.commit();

    return Response.json(
      {
        success: true,
        message: "100 seats initialized successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Seat initialization error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to initialize seats",
        error: error.message,
      },
      { status: 500 }
    );
  }
}