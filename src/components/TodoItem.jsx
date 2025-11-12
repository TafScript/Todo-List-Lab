import React from "react";

export default function TodoItem({ todo, onToggle, onDelete, onEdit, onSave }) {
  return (
    <li style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
      {todo.editing ? (
        <>
          <input
            value={todo.text}
            onChange={(e) => onSave(todo.id, e.target.value, false)} // live update while typing
          />
          <button onClick={() => onSave(todo.id, todo.text, true)}>Save</button>
        </>
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
          />
          <span
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              flexGrow: 1,
              marginLeft: "10px",
            }}
          >
            {todo.text}
          </span>
          <button onClick={() => onEdit(todo.id)}>Edit</button>
          <button onClick={() => onDelete(todo.id)} disabled={!todo.completed}>
            Delete
          </button>
        </>
      )}
    </li>
  );
}