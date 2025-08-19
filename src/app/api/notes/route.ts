import { currentUser } from "@clerk/nextjs/server"; // ✅ fonction serveur correcte
import { NextResponse } from "next/server";
import { db } from "@/db";
import { notes } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  const user = await currentUser();
  if (!user)
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const userNotes = await db
    .select()
    .from(notes)
    .where(eq(notes.userId, user.id)); // 🔹 utiliser user.id ici
  return NextResponse.json(userNotes);
}

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user)
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const body = await req.json();
  const newNote = await db
    .insert(notes)
    .values({
      title: body.title,
      content: body.content,
      userId: user.id, // 🔹 ici aussi
    })
    .returning();

  return NextResponse.json(newNote[0]);
}
