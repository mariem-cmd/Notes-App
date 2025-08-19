"use client";
import { useState, useEffect } from "react";
import { useUser, SignInButton, UserButton } from "@clerk/nextjs";

type Note = {
  id: string;
  title: string;
  content: string;
  userId: string;
};

export default function Home() {
  const { isSignedIn, user } = useUser();
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function fetchNotes() {
    const res = await fetch("/api/notes");
    if (res.ok) setNotes(await res.json());
  }

  async function addNote() {
    await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    setTitle("");
    setContent("");
    fetchNotes();
  }

  useEffect(() => {
    if (isSignedIn) fetchNotes();
  }, [isSignedIn]);

  if (!isSignedIn) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">Notes App</h1>
        <p>Veuillez vous connecter pour accéder à vos notes.</p>
        <SignInButton />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Bienvenue {user?.firstName}</h1>
        <UserButton />
      </div>

      <div className="mb-4">
        <input
          className="border p-2 mr-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Titre"
        />
        <textarea
          className="border p-2 mr-2"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Contenu"
        />
        <button
          onClick={addNote}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Ajouter
        </button>
      </div>

      <ul>
        {notes.map((n) => (
          <li key={n.id} className="border-b py-2">
            <strong>{n.title}</strong> – {n.content}
          </li>
        ))}
      </ul>
    </div>
  );
}
