import React, { useState, useEffect } from "react";
import NotesForm from "./components/NotesForm";
import NotesList from "./components/NoteList";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState("");
  const [editId, setEditId] = useState(null);

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(savedNotes);
  }, []);

  // Save notes to localStorage
  const saveNotes = (updatedNotes) => {
    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
  };

  // Add a new note
  const addNote = () => {
    if (!currentNote.trim()) return;

    const newNote = { id: Date.now(), text: currentNote };
    saveNotes([...notes, newNote]);
    setCurrentNote("");
  };

  // Update an existing note
  const updateNote = () => {
    const updatedNotes = notes.map((note) =>
      note.id === editId ? { ...note, text: currentNote } : note,
    );
    saveNotes(updatedNotes);
    setCurrentNote("");
    setEditId(null);
  };

  // Delete a note
  const deleteNote = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    saveNotes(updatedNotes);
  };

  // Start editing a note
  const startEdit = (note) => {
    setEditId(note.id);
    setCurrentNote(note.text);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start p-10">
      <div className="border-1 border-gray-500 rounded-2xl p-6 w-full max-w-4xl">
        <h1 className="text-3xl font-san-serif mb-4 text-black">Notes CRUD (localStorage)</h1>

        <p className="text-slate-500 mt-2 mb-6">
          Wireframe-friendly layout to demo CRUD + localStorage.
        </p>

        <NotesForm
          currentNote={currentNote}
          setCurrentNote={setCurrentNote}
          addNote={addNote}
          updateNote={updateNote}
          editId={editId}
        />

        <NotesList
          notes={notes}
          startEdit={startEdit}
          deleteNote={deleteNote}
        />
      </div>
    </div>
  );
}

export default App;