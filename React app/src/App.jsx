import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import { getTasks } from "./api/api";

export default function App() {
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-extrabold text-blue-700 mb-8 drop-shadow">
        📋 Daily Task Manager
      </h1>

      {!username ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
          <Login onLogin={setUsername} />
          <Signup />
        </div>
      ) : (
        <div className="w-full max-w-2xl space-y-6">
          <div className="flex justify-between items-center bg-white p-4 shadow rounded-xl">
            <h2 className="text-2xl font-semibold text-gray-700">
              Welcome, <span className="text-blue-600">{username}</span>
            </h2>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-1 rounded-md hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>

          <AddTask username={username} onAdd={loadTasks} />
          <TaskList tasks={tasks} refresh={loadTasks} />
        </div>
      )}
    </div>
  );
}
