import React, { useState } from "react";
import { login } from "../api/api";

function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await login(name, password);
    if (res.ok) {
      localStorage.setItem("username", name);
      onLogin(name);
    } else {
      alert(await res.text());
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-3">
      <h2 className="text-xl font-bold text-blue-600">Login</h2>
      <form onSubmit={handleLogin}>
        <input
          className="w-full border rounded px-3 py-2"
          placeholder="Username"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="password"
          className="w-full border rounded px-3 py-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">Login</button>
      </form>
    </div>
  );
}


export default Login;
