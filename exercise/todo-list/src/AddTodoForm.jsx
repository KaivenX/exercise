import { useState } from "react";

export default function AddTodoForm({ addNewTodo }) {
  const [label, setLabel] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedLabel = label.trim();

    if (!trimmedLabel) return;

    addNewTodo({ label: trimmedLabel, isCompleted: false });
    setLabel("");
  };

  return (
    <form className="d-flex gap-2 mt-3" onSubmit={handleSubmit}>
      <input
        className="form-control"
        value={label}
        onChange={(event) => setLabel(event.target.value)}
        placeholder="Add a todo"
        aria-label="Todo label"
      />
      <button className="btn btn-primary" type="submit">
        Add
      </button>
    </form>
  );
}
