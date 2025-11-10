import React, { useState } from "react";
import { signup } from "../api/api";

function Signup() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    const message = await signup(name, password, confirm);
    alert(message);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-3">
      <h2 className="text-xl font-bold text-blue-600">Signup</h2>
      <form onSubmit={handleSignup}>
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
        <input
          type="password"
          className="w-full border rounded px-3 py-2"
          placeholder="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">Signup</button>
      </form>
    </div>
  );
}


export default Signup;
