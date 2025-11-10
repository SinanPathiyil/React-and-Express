import React from "react";
import { updateTaskStatus, deleteTask } from "../api/api";

export default function TaskList({ tasks, refresh }) {
  const toggleTask = async (task) => {
    await updateTaskStatus(task.id, !task.is_completed);
    refresh();
  };

  const removeTask = async (id) => {
    await deleteTask(id);
    refresh();
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="text-lg font-semibold text-gray-700 mb-3">Your Tasks</h3>
      {tasks.length === 0 ? (
        <p className="text-gray-500 text-sm">No tasks yet. Add one above!</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((t) => (
            <li
              key={t.id}
              className="flex justify-between items-center border-b pb-2"
            >
              <div>
                <p
                  className={`font-medium ${
                    t.is_completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {t.title}
                </p>
                <p className="text-sm text-gray-500">{t.description}</p>
                <p className="text-xs text-gray-400">
                  Due: {t.due_date || "N/A"}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleTask(t)}
                  className={`px-3 py-1 text-sm rounded text-white ${
                    t.is_completed
                      ? "bg-yellow-400 hover:bg-yellow-500"
                      : "bg-green-500 hover:bg-green-600"
                  }`}
                >
                  {t.is_completed ? "Undo" : "Done"}
                </button>
                <button
                  onClick={() => removeTask(t.id)}
                  className="px-3 py-1 text-sm rounded text-white bg-red-500 hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
