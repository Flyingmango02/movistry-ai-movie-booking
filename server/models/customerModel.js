const pool = require("../config/db/database");

class Customer {
    constructor(name, email, phone_num, role, password) {
        this.name = name;
        this.email = email;
        this.phone_num = phone_num;
        this.role = role;
        this.password = password;
    }

    static async findAll() {
        const text = "SELECT * FROM users WHERE role = $1;";
        const value = ["Customer"];

        const res = await pool.query(text, value);

        return res.rows;
    }

    static async findById(id) {
        const text = "SELECT * FROM users WHERE id = $1 AND role = $2;";
        const value = [id, "Customer"];

        const res = await pool.query(text, value);

        return res.rows[0];
    }

    static async delete(id) {
        const text = "DELETE FROM users WHERE id = $1 AND role = $2 RETURNING *";
        const value = [id, "Customer"];

        const res = await pool.query(text, value);
        return res.rows[0];
    }

    async edit(id) {
        const text = "UPDATE users SET name = $1, email = $2, phone_num = $3 WHERE id = $4 RETURNING *";
        const values = [this.name, this.email, this.phone_num, id];

        const res = await pool.query(text, values);
        return res.rows[0];
    }
}

module.exports = Customer;