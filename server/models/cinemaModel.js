const pool = require('../config/db/database');

class Cinema {
    constructor(name, city, state, address, status) {
        this.name = name;
        this.city = city;
        this.state = state;
        this.address = address;
        this.status = status;
    }

    static async findAll() {
        const text = "SELECT * FROM cinemas WHERE status = $1;";
        const value = ["Active"];

        const res = await pool.query(text, value);

        return res.rows;
    }

    static async findByName(name) {
        const text = "SELECT 1 FROM cinemas WHERE name = $1 AND status = $2;";
        const values = [name, "Active"];

        const res = await pool.query(text, values);

        return res.rows[0];
    }

    async create() {
        const text = "INSERT INTO cinemas (name, city, state, address, status) VALUES ($1, $2, $3, $4, $5) RETURNING *;";
        const values = [this.name, this.city, this.state, this.address, this.status];

        const res = await pool.query(text, values);

        return res.rows[0];
    }
}

module.exports = Cinema;