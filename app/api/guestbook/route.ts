import { NextResponse } from "next/server";

// In-memory store for guestbook entries during server runtime
let guestbookEntries: Array<{
  id: number;
  name: string;
  role: string;
  location: string;
  timestamp: number;
  message: string;
}> = [];

export async function GET() {
  return NextResponse.json({
    success: true,
    entries: guestbookEntries
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, role, message, visitorId } = body;

    if (!name || !name.trim()) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const newEntry = {
      id: visitorId || Date.now(),
      name: name.trim(),
      role: role || "Engineering Peer",
      location: "India 🇮🇳",
      timestamp: Date.now(),
      message: message ? message.trim() : "Stopped by Arshpreet's portfolio!"
    };

    guestbookEntries.unshift(newEntry);

    return NextResponse.json({
      success: true,
      entry: newEntry,
      allEntries: guestbookEntries
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to save entry" }, { status: 500 });
  }
}
