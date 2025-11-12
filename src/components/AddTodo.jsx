import React from "react";

export default function AddTodo({ newTodo, setNewTodo, onAdd }) {
  return (
    <div className="add-todo">
      <input
        type="text"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Add a new todo"
      />
      <button onClick={onAdd}>Add</button>
    </div>
  );
}
