import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const CONTACTS_FILE = path.join(DATA_DIR, "contacts.json");

interface ContactEntry {
  name: string;
  email: string;
  message: string;
  timestamp: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const entry: ContactEntry = {
      name,
      email,
      message,
      timestamp: new Date().toISOString(),
    };

    // Ensure data directory exists
    await fs.mkdir(DATA_DIR, { recursive: true });

    // Read existing contacts or start fresh
    let contacts: ContactEntry[] = [];
    try {
      const data = await fs.readFile(CONTACTS_FILE, "utf-8");
      contacts = JSON.parse(data);
    } catch {
      // File does not exist yet
    }

    contacts.push(entry);
    await fs.writeFile(CONTACTS_FILE, JSON.stringify(contacts, null, 2));

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
