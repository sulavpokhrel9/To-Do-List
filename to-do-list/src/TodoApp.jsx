import React, { useState } from "react";
import "./TodoApp.css";

function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    const task = { id: Date.now(), text: newTask, completed: false };
    setTasks([...tasks, task]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const pending = tasks.filter((t) => !t.completed).length;
  const completed = tasks.filter((t) => t.completed).length;

  return (
    <div className="app">
      <div className="todo-card">
        <h1 className="title">My Tasks</h1>
        <p className="subtitle">Stay organized and get things done ✨</p>

        {/* Stats */}
        <div className="stats">
          <div className="card">
            <p className="number">{pending}</p>
            <p className="label">Pending</p>
          </div>
          <div className="card">
            <p className="number green">{completed}</p>
            <p className="label">Completed</p>
          </div>
        </div>

        {/* Add task */}
        <div className="add-task">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button onClick={addTask}>+</button>
        </div>

        {/* Task list */}
        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty">No tasks yet. Add your first task 🚀</p>
          ) : (
            <ul>
              {tasks.map((task) => (
                <li key={task.id} className="task">
                  <span
                    className={task.completed ? "completed" : ""}
                    onClick={() => toggleTask(task.id)}
                  >
                    {task.text}
                  </span>
                  <button
                    className="delete"
                    onClick={() => deleteTask(task.id)}
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default TodoApp;
