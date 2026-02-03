import { db } from "@/app/firebaseConfig";
import { collection, getDocs } from "firebase/firestore";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const querySnapshot = await getDocs(collection(db, 'history'));
    const data = querySnapshot.docs.map(doc => ({ ...doc.data() }));
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: 'Error fetching documents: ' + e.message }, { status: 500 });
  }
}
