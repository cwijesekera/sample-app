import { db } from "@/app/firebaseConfig";
import { HistoryItem } from "@/app/types";
import { addDoc, collection } from "firebase/firestore";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    const result = await fetch(
      "https://69823e7dc9a606f5d4497fd7.mockapi.io/api/v1/CarbonIndex/1",
      { cache: "no-store" },
    );

    if (!result.ok) {
      return NextResponse.json({ error: "API Failed" }, { status: 502 });
    } else {
      const data = await result.json();
      addLookupEntry(data);
      return NextResponse.json(data);
    }
  } catch (err) {
    return NextResponse.json({ error: err }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
    const { date } = await req.json();
  try {
    const result = await fetch(
      "https://69823e7dc9a606f5d4497fd7.mockapi.io/api/v1/CarbonIndex/1",
      { cache: "no-store" },
    );

    if (!result.ok) {
      return NextResponse.json({ error: "API Failed" }, { status: 502 });
    } else {
      const data = await result.json();
      addLookupEntry({...data, date});
      return NextResponse.json(data);
    }
  } catch (err) {
    return NextResponse.json({ error: err }, { status: 500 });
  }
}

async function addLookupEntry(data: HistoryItem) {
  const docRef = await addDoc(collection(db, "history"), {
    ...data,
  });
  console.log("Lookup entry added to db with ID: ", docRef.id);
}
