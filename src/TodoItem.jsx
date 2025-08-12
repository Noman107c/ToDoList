import React, { useState } from "react";
import { FaEdit, FaTrash, FaCheckCircle, FaRegCircle } from "react-icons/fa";

const TodoItem = ({ task, toggleComplete, editTask, deleteTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleEdit = () => {
    if (isEditing) {
      editTask(task.id, newText);
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className="todo-item">
      <span
        className="status-icon"
        onClick={() => toggleComplete(task.id)}
        title={task.completed ? "Mark as Incomplete" : "Mark as Complete"}
      >
        {task.completed ? (
          <FaCheckCircle color="green" size={20} />
        ) : (
          <FaRegCircle color="gray" size={20} />
        )}
      </span>

      {isEditing ? (
        <input
          className="edit-input"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <span className={task.completed ? "completed" : ""}>
          {task.text}
        </span>
      )}

      <button onClick={handleEdit}>
        <FaEdit /> {isEditing ? "Save" : "Edit"}
      </button>
      <button onClick={() => deleteTask(task.id)}>
        <FaTrash /> Delete
      </button>
    </div>
  );
};

export default TodoItem;
