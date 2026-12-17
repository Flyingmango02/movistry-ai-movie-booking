const pool = require("../config/db/database");

class Hall{
    constructor (cinema_id, hall_num, capacity, status) {
        this.cinema_id = cinema_id;
        this.hall_num = hall_num;
        this.capacity = capacity;
        this.status = status;
    }

    static async findByCinemaId(cinemaId) {
        const text = "SELECT * FROM halls WHERE cinema_id = $1;";
        const value = [cinemaId];

        const res = await pool.query(text, value);

        return res.rows;
    }
}

module.exports = Hall;