import { useState } from "react";
import Notes from "./components/Notes";

function App() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("note1");

  const [notes, setNotes] = useState({
    note1: [],
    note2: [],
    note3: [],
  });

  const addNote = () => {
    if (text.trim() === "") {
      alert("Введите текст");
      return;
    }

    setNotes((prev) => ({
      ...prev,
      [category]: [...prev[category], text],
    }));

    setText("");
  };

  return (
    <Notes
      text={text}
      setText={setText}
      category={category}
      setCategory={setCategory}
      notes={notes}
      addNote={addNote}
    />
  );
}

export default App;
