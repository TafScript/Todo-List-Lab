import React, { useState } from "react";
import AddTodo from "./AddTodo";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  // add to list
  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos([
      { id: Date.now(), text: newTodo, completed: false, editing: false },
      ...todos,
    ]);
    setNewTodo("");
  };

  // Toggle complete
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete list item
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Start edit the list item
  const editTodo = (id) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, editing: true } : todo))
    );
  };

  // update edited item text on list
  const updateTodo = (todo, newText, finishEdit) => {
    return {
      ...todo,
      text: newText,
      editing: finishEdit ? false : todo.editing,
    };
  };
  // Save edited item on list
  const saveTodo = (id, newText, finishEdit = true) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? updateTodo(todo, newText, finishEdit) : todo
      )
    );
  };

  return (
    <div className="container">
      <h1>Todo List</h1>
      <AddTodo newTodo={newTodo} setNewTodo={setNewTodo} onAdd={addTodo} />
      <ul>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleComplete}
            onDelete={deleteTodo}
            onEdit={editTodo}
            onSave={saveTodo}
          />
        ))}
      </ul>
    </div>
  );
}
