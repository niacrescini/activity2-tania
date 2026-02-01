import React from "react";

function NotesForm({
  currentNote,
  setCurrentNote,
  addNote,
  updateNote,
  editId,
}) {
  return (
    <div className="border-1 border-dashed border-indigo-200 rounded-xl p-6 mb-6 bg-slate-50">
      <h2 className="text-xs tracking-[0.3em] text-slate-500 mb-4">CREATE NOTE</h2>

      <div className="flex gap-4 items-center">
        <input
          type="text"
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
          placeholder="Enter your note..."
           className="flex-1 rounded-2xl border border-slate-300 px-5 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-black-300"
        />

        {editId ? (
          <button
            onClick={updateNote}
            className="px-4 py-2 bg-black text-white rounded-2xl border-2 border-black"
          >
            Update
          </button>
        ) : (
          <button
            onClick={addNote}
            className="px-4 py-2 bg-black text-white rounded-2xl hover:border-1 border-black"
          >
            Add Note
          </button>
        )}
      </div>
    </div>
  );
}

export default NotesForm;