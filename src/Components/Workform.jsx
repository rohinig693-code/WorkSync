import React, { useState } from "react";

export default function Workform({ addTask }) {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("medium");
  const [category, setCategory] = useState("general");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.trim() === "") {
      alert("Please enter a task!");
      return;
    }

    addTask({
      text: task,
      priority,
      category,
      dueDate,
      completed: false,
    });

    // Reset form
    setTask("");
    setPriority("medium");
    setCategory("general");
    setDueDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">

      {/* Top Row */}
      <div className="top-row">

        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button type="submit">
          Add Task
        </button>

      </div>

      {/* Bottom Row */}
      <div className="bottom-row">

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="high">🔥 High</option>
          <option value="medium">⚡ Medium</option>
          <option value="low">🟢 Low</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="general">📂 General</option>
          <option value="work">💼 Work</option>
          <option value="personal">🏠 Personal</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

      </div>

    </form>
  );
}