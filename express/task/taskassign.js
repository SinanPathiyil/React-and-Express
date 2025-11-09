// dbhlper/taskhelper.js
const { pool } = require('../db');



const taskhelper = {
  async addTask(username, title, description, due_date) {
    try {
      const query = `
        INSERT INTO tasks (username, title, description, due_date, created_at)
        VALUES ($1, $2, $3, $4, NOW()) RETURNING *;
      `;
      const result = await pool.query(query, [username, title, description, due_date]);
      return { success: true, data: result.rows[0] };
    } catch (err) {
      console.error("Error adding task:", err);
      return { success: false, message: "Database error adding task" };
    }
  },



  // Get all tasks for a user
  async getTasks(username) {
    try {
      const result = await pool.query(`SELECT * FROM tasks WHERE username = $1 ORDER BY created_at DESC;`, [username]);
      return { success: true, data: result.rows };
    } catch (err) {
      console.error("Error fetching tasks:", err);
      return { success: false, message: "Database error fetching tasks" };
    }
  },

  // Update a task’s completion status
  async updateTaskStatus(task_id, is_completed) {
    try {
      const result = await pool.query(
        `UPDATE tasks SET is_completed = $1 WHERE id = $2 RETURNING *;`,
        [is_completed, task_id]
      );
      return { success: true, data: result.rows[0] };
    } catch (err) {
      console.error("Error updating task:", err);
      return { success: false, message: "Database error updating task" };
    }
  },

  // Delete a task
  async deleteTask(task_id) {
    try {
      await pool.query(`DELETE FROM tasks WHERE id = $1;`, [task_id]);
      return { success: true, message: "Task deleted successfully" };
    } catch (err) {
      console.error("Error deleting task:", err);
      return { success: false, message: "Database error deleting task" };
    }
  }
};

module.exports = taskhelper;
