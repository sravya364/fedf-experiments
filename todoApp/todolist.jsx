import React, { useState } from "react";

function ToDoList() {
  const [task, setTask] = useState("");     // to store current input
  const [tasks, setTasks] = useState([]);   // to store all tasks

  // Function to add a new task
  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);   // add new task to list
      setTask("");                  // clear input field
    }
  };

  return (
    <div>
      <h2>To-Do List</h2>

      {/* Input box and Add button */}
      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      {/* Render list dynamically using map() */}
      <ul>
        {tasks.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoList;
