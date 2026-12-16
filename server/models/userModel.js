const pool = require('../config/db/database');

class User {
    constructor (name, email, phone_num, role, password) {
        this.name = name;
        this.email = email;
        this.phone_num = phone_num;
        this.role = role;
        this.password = password;
    }

    static async findByEmail(email) {
        const text = `
            SELECT EXISTS (
                SELECT 1 FROM users WHERE email = $1
            );
        `;
        const value = [email];

        const res = await pool.query(text, value);

        return res.rows[0].exists;
    }

    static async getByEmail(email) {
        const text = "SELECT * FROM users WHERE email = $1;";
        const value = [email];

        const res = await pool.query(text, value);

        return res.rows[0];
    }

    static async getById(userId) {
        const text = "SELECT name, email, phone_num, role FROM users WHERE id = $1";
        const value = [userId];

        const res = await pool.query(text, value);
        return res.rows[0];
    }

    async create() {
        const text = "INSERT INTO users (name, email, phone_num, role, password) VALUES ($1, $2, $3, $4, $5) RETURNING *;";
        const values = [this.name, this.email, this.phone_num, this.role, this.password];

        const res = await pool.query(text, values);

        return res.rows[0];
    }
}

module.exports = User;