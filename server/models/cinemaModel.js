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
        const text = "SELECT * FROM cinemas;";

        const res = await pool.query(text);

        return res.rows;
    }
}

module.exports = Cinema;