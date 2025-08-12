import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ tasks, toggleComplete, editTask, deleteTask }) => {
  return (
    <div className="todo-list">
      {tasks.length === 0 ? (
        <p className="empty">No tasks yet. Add one above!</p>
      ) : (
        tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            toggleComplete={toggleComplete}
            editTask={editTask}
            deleteTask={deleteTask}
          />
        ))
      )}
    </div>
  );
};

export default TodoList;
