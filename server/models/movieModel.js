const pool = require('../config/db/database');

class Movies {
    constructor(
        title,
        genre,
        duration,
        price,
        release_date,
        status
    ) {
        this.title = title;
        this.genre = genre;
        this.duration = duration;
        this.price = price;
        this.release_date = release_date;
        this.status = status;
    }

    static async findAll() {
        const text = "SELECT * FROM movies;";
        const res = await pool.query(text);

        return res.rows;
    }

    static async findById(id) {
        const text = "SELECT * FROM movies WHERE id = $1";
        const value = [id];

        const res = await pool.query(text, value);
        return res.rows[0];
    }

    async createMovie() {
        const text = "INSERT INTO movies (title, genre, duration, price, release_date, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *;";
        const value = [this.title, this.genre, this.duration, this.price, this.release_date, this.status];

        const res = await pool.query(text, value);
        return res.rows[0];
    }

    async updateMovie(id) {
        const text = "UPDATE movies SET title = $1, genre = $2, duration = $3, price = $4, release_date = $5, status = $6 WHERE id = $7 RETURNING *;";
        const value = [this.title, this.genre, this.duration, this.price, this.release_date, this.status, id];

        const res = await pool.query(text, value);
        return res.rows[0];
    }

    static async deleteMovie(id) {
        const text = "DELETE FROM movies WHERE id = $1 RETURNING *;";
        const value = [id];

        const res = await pool.query(text, value);
        return res.rows[0];
    }
}

module.exports = Movies;