import React from "react";

function NotesList({ notes, startEdit, deleteNote }) {
  return (
    <div className="border-1 border-dashed border-indigo-200 rounded-xl p-6 bg-slate-50">
      <h2 className="text-xs tracking-[0.3em] text-slate-500 mb-4">NOTES</h2>
      <ul className="space-y-4">
        {notes.length === 0 ? (
          <li className="p-3 bg-white rounded-xl border-1 border-dashed border-indigo-200 text-gray-400 text-center san-serif">
            No notes yet.
          </li>
        ) : (
          notes.map((note) => (
            <li
              key={note.id}
              className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-6 py-4"
            >
              <span className="flex-1 text-black">{note.text}</span>

              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(note)}
                  className="rounded-xl border border-slate-400 px-5 py-2 text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="rounded-xl bg-slate-900 text-white px-5 py-2 text-sm"
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default NotesList;