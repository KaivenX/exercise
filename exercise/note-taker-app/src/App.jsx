import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./component/Navigation";
import Home from "./page/Home";
import EditNote from "./page/EditNote";
import Categories from "./page/Categories";
import "./App.css";

const App = () => {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    if (saved) return JSON.parse(saved);
    return [
      { id: 1, title: "Which theme should we pick?", category: "Ideas", updated: "2025-07-20T18:58:00", content: "" },
      { id: 2, title: "Project making week", category: "Personal", updated: "2025-07-20T18:58:00", content: "" },
      { id: 3, title: "Assignment Sheets", category: "Work", updated: "2025-07-20T18:57:00", content: "" },
    ];
  });

  const saveNotes = (nextNotes) => {
    setNotes(nextNotes);
    localStorage.setItem("notes", JSON.stringify(nextNotes));
  };

  const deleteNote = (id) => saveNotes(notes.filter((note) => note.id !== id));

  const addOrUpdateNote = (note) => {
    const exists = notes.some((item) => item.id === note.id);
    const nextNotes = exists
      ? notes.map((item) => (item.id === note.id ? note : item))
      : [note, ...notes];
    saveNotes(nextNotes);
  };

  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home notes={notes} deleteNote={deleteNote} />} />
        <Route path="/note/:id" element={<EditNote notes={notes} addOrUpdateNote={addOrUpdateNote} />} />
        <Route path="/categories" element={<Categories notes={notes} />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
