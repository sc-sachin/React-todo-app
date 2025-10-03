
"use client";

import { useState } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, task]);
    setTask(""); // clear input
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h1>✅ Next.js Todo App</h1>

      {/* Input */}
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
        style={{ padding: "8px", width: "70%" }}
      />

      <button onClick={addTodo} style={{ padding: "8px 12px", marginLeft: "8px" }}>
        Add
      </button>

      {/* Todo List */}
     <ul>
  {todos.map((todo, index) => (
    <li key={index} style={{ margin: "5px 0" }}>
      {todo} 
      <button 
        onClick={() => setTodos(todos.filter((_, i) => i !== index))}
        style={{ marginLeft: "10px", color: "red" }}
      >
        ❌
      </button>
    </li>
  ))}
</ul>
      
    </div>
  );
}
