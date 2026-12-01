import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditNote({ notes, addOrUpdateNote }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const existing = id === "new" ? null : notes.find((note) => String(note.id) === id);
  const [title, setTitle] = useState(existing?.title || "");
  const [category, setCategory] = useState(existing?.category || "");
  const [content, setContent] = useState(existing?.content || "");

  const submit = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    addOrUpdateNote({
      id: existing?.id || Date.now(),
      title: title.trim(),
      category: category.trim(),
      content,
      updated: new Date().toISOString(),
    });
    navigate("/");
  };

  return (
    <main className="form-page">
      <form className="note-form" onSubmit={submit}>
        <h1>{existing ? "Edit Note" : "Add Note"}</h1>
        <label>Title<input value={title} onChange={(event) => setTitle(event.target.value)} required /></label>
        <label>Category<input value={category} onChange={(event) => setCategory(event.target.value)} /></label>
        <label>Content<textarea value={content} onChange={(event) => setContent(event.target.value)} /></label>
        <div className="form-actions">
          <button type="button" onClick={() => navigate("/")}>Cancel</button>
          <button type="submit" className="save-button">Save</button>
        </div>
      </form>
    </main>
  );
}

export default EditNote;
