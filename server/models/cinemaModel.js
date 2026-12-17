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
}

module.exports = Cinema;