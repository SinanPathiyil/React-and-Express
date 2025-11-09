const { pool } = require('../db');

const authhelper = {
    async signup(name, password, confirmpass) {
        try {
            // Check if user already exists
            const userCheck = await pool.query(
                'SELECT * FROM users WHERE username = $1',
                [name]
            );
            if (userCheck.rows.length > 0) {
                return { success: false, message: "User already exists" };
            }

            // Insert new user
            await pool.query(
                'INSERT INTO users (username, password) VALUES ($1, $2)',
                [name, password]
            );
            return { success: true };
        } catch (err) {
            console.error(err);
            return { success: false, message: "Database error" };
        }
    }
};

module.exports = authhelper;