import React, { useState } from "react";
import { FaPlus } from "react-icons/fa"; // Add icon

const TodoForm = ({ addTask }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(text);
    setText("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">
        <FaPlus /> Add
      </button>
    </form>
  );
};

export default TodoForm;
