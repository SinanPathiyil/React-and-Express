const { pool } = require('../db');

const loginhelper = {
    async login(name, password) {
        try {
            const result = await pool.query(
                'SELECT * FROM users WHERE username = $1 AND password = $2',
                [name, password]
            );
            if (result.rows.length > 0) {
                return { success: true, message: "Login successful" };
            } else {
                return { success: false, message: "Invalid username or password" };
            }
        } catch (err) {
            console.error(err);
            return { success: false, message: "Database error" };
        }
    }
};

module.exports = loginhelper;