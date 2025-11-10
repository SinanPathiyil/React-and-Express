import React, { useState } from "react";
import { updateTaskStatus, deleteTask } from "../api/api";

function TaskList({ tasks, refresh }) {
  const toggleTask = async (task) => {
    await updateTaskStatus(task.id, !task.is_completed);
    refresh();
  };

  const removeTask = async (id) => {
    await deleteTask(id);
    refresh();
  };

  return (
    <div>
      <h3>Your Tasks</h3>
      {tasks.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        <ul>
          {tasks.map((t) => (
            <li key={t.id}>
              <b style={{ textDecoration: t.is_completed ? "line-through" : "none" }}>
                {t.title}
              </b>{" "}
              - {t.description} ({t.due_date})
              <br />
              <button onClick={() => toggleTask(t)}>
                {t.is_completed ? "Undo" : "Complete"}
              </button>
              <button onClick={() => removeTask(t.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
