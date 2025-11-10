import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import { getTasks } from "./api/api";


function App() {
  const [username, setUsername] = useState(localStorage.getItem("username") || "");
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    if (!username) return;
    const data = await getTasks(username);
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, [username]);

  const logout = () => {
    localStorage.removeItem("username");
    setUsername("");
    setTasks([]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📋 To-Do List</h1>
      {!username ? (
        <>
          <Login onLogin={setUsername} />
          <Signup />
        </>
      ) : (
        <>
          <h2>Welcome, {username}</h2>
          <button onClick={logout}>Logout</button>
          <AddTask username={username} onAdd={loadTasks} />
          <TaskList tasks={tasks} refresh={loadTasks} />
        </>
      )}
    </div>
  );
}

export default App;
