import { useState } from "react";
import { Link } from "react-router-dom";

const formatDate = (value) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));

function Home({ notes, deleteNote }) {
  const [category, setCategory] = useState("All Categories");
  const [sort, setSort] = useState("Last Updated");
  const categories = ["All Categories", ...new Set(notes.map((note) => note.category).filter(Boolean))];
  let visibleNotes = category === "All Categories" ? [...notes] : notes.filter((note) => note.category === category);

  if (sort === "Title") visibleNotes.sort((a, b) => a.title.localeCompare(b.title));
  else visibleNotes.sort((a, b) => new Date(b.updated) - new Date(a.updated));

  return (
    <main className="notes-page">
      <div className="notes-header">
        <h1>All Notes ({visibleNotes.length})</h1>
        <div className="filters">
          <label>
            <span>Category</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            <span>Sort By</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option>Last Updated</option>
              <option>Title</option>
            </select>
          </label>
        </div>
      </div>

      <section className="notes-grid">
        {visibleNotes.map((note) => (
          <article className="note-card" key={note.id}>
            <h2>{note.title}</h2>
            {note.category && <span className={`category-tag ${note.category.toLowerCase()}`}>{note.category}</span>}
            <time>{formatDate(note.updated)}</time>
            <div className="card-actions">
              <Link to={`/note/${note.id}`} className="edit-link">
                <span className="pencil-icon" aria-hidden="true"></span>Edit
              </Link>
              <button type="button" className="delete-link" onClick={() => deleteNote(note.id)}>
                <span className="trash-icon" aria-hidden="true"></span>Delete
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Home;
