const API_BASE = "http://localhost:4000";

export const signup = async (name, password, confirmpass) => {
  const res = await fetch(`${API_BASE}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, password, confirmpass }),
  });
  return res.text();
};

export const login = async (name, password) => {
  const res = await fetch(`${API_BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, password }),
  });
  return res;
};

export const getTasks = async (username) => {
  const res = await fetch(`${API_BASE}/tasks/${username}`);
  return res.json();
};

export const addTask = async (username, title, description, due_date) => {
  const res = await fetch(`${API_BASE}/add-task`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, title, description, due_date }),
  });
  return res.json();
};

export const updateTaskStatus = async (id, is_completed) => {
  const res = await fetch(`${API_BASE}/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ is_completed }),
  });
  return res.json();
};

export const deleteTask = async (id) => {
  await fetch(`${API_BASE}/tasks/${id}`, { method: "DELETE" });
};
