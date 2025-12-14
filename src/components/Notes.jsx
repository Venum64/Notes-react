import { useState } from 'react'

const Notes = ({
  text,
  setText,
  category,
  setCategory,
  notes,
  addNote,
}) => {
  return (
    <div className="notes-page">
      <h1>Notes</h1>
      <p>Add your notes here!</p>

      <div className="form">
        <input
          type="text"
          placeholder="Type here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="note1">Note #1</option>
          <option value="note2">Note #2</option>
          <option value="note3">Note #3</option>
        </select>

        <button onClick={addNote}>Add</button>
      </div>

      <div className="notes-container">
        <div className="note-box">
          <div className="note-title">Note #1</div>
          {notes.note1.map((note, i) => (
            <p key={i}>{note}</p>
          ))}
        </div>

        <div className="note-box">
          <div className="note-title">Note #2</div>
          {notes.note2.map((note, i) => (
            <p key={i}>{note}</p>
          ))}
        </div>

        <div className="note-box">
          <div className="note-title">Note #3</div>
          {notes.note3.map((note, i) => (
            <p key={i}>{note}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Notes;
