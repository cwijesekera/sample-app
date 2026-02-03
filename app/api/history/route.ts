import { db } from "@/app/firebaseConfig";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const q = query(
      collection(db, "history"),
      orderBy("date", "desc")
    );

    const querySnapshot = await getDocs(q);

    const data = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json(
      { error: "Error fetching documents: " + e.message },
      { status: 500 }
    );
  }
}
