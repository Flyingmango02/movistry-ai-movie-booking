const Movies = require('../models/movieModel');

const getMoviePage = async (req, res) => {
    try {
        const movies = await Movies.findAll();

        return res.status(200).json({ movies });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "An unexpected error occured."
        });
    }
};

const getMovieDetailsPage = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!id || !Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid Id" });
        }

        const movie = await Movies.findById(id);

        if (!movie) {
            res.status(404).json({
                message: "Error: Movie does not exists."
            });
        }

        movie.release_date = new Date(movie.release_date).toLocaleDateString('en-CA', {
            timeZone: 'Asia/Kuala_Lumpur'
        });

        return res.status(200).json({ movie });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "An unexpected error occurred."
        });
    }
};

const createMovie = async (req, res) => {
    try {
        const { title, genre, duration, price, release_date, status } = req.body;

        const validTitleGenre = validateTitleGenre(title, genre);
        if (!validTitleGenre) {
            return res.status(400).json({
                message: "Invalid title or genre."
            });
        }

        const convertedDuration = Number(duration);
        const validDuration = validateDuration(convertedDuration);
        if (!validDuration) {
            return res.status(400).json({
                message: "Invalid duration."
            });
        }

        const convertedPrice = Number(price);
        const validPrice = validatePrice(convertedPrice);
        if (!validPrice) {
            return res.status(400).json({
                message: "Invalid Price."
            });
        }

        const validDate = validateDate(release_date);
        if (!validDate) {
            return res.status(400).json({
                message: "Invalid Date."
            });
        }

        const validStatus = validateStatus(status);
        if (!validStatus) {
            return res.status(400).json({
                message: "Invalid status."
            });
        }

        const movie = new Movies(title.trim(), genre.trim(), duration, price, release_date, status);
        const newMovie = await movie.createMovie();

        if (!newMovie) {
            return res.status(500).json({
                message: "Failed to create movie."
            });
        }

        return res.status(201).json({
            message: "Successfully created movie.",
            movie: newMovie
        });
    } catch (err) {
        console.error("Error: ", err);
        return res.status(500).json({
            message: "Failed to create movie."
        });
    }
};

const updateMovie = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!id || !Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid Id" });
        }

        const foundMovie = Movies.findById(id);
        if (!foundMovie) {
            return res.status(404).json({
                message: "Movie not found."
            });
        }

        const { title, genre, duration, price, release_date, status } = req.body;

        const validTitleGenre = validateTitleGenre(title, genre);
        if (!validTitleGenre) {
            return res.status(400).json({
                message: "Invalid title or genre."
            });
        }

        const convertedDuration = Number(duration);
        const validDuration = validateDuration(convertedDuration);
        if (!validDuration) {
            return res.status(400).json({
                message: "Invalid duration."
            });
        }

        const convertedPrice = Number(price);
        const validPrice = validatePrice(convertedPrice);
        if (!validPrice) {
            return res.status(400).json({
                message: "Invalid Price."
            });
        }

        const validDate = validateDate(release_date);
        if (!validDate) {
            return res.status(400).json({
                message: "Invalid Date."
            });
        }

        const validStatus = validateStatus(status);
        if (!validStatus) {
            return res.status(400).json({
                message: "Invalid status."
            });
        }

        const movie = new Movies(title.trim(), genre.trim(), convertedDuration, price, release_date, status);
        const updatedMovie = await movie.updateMovie(id);

        if (!updatedMovie) {
            return res.status(500).json({
                message: "Failed to update movie."
            });
        }

        return res.status(201).json({
            message: "Successfully updated movie.",
            movie: updatedMovie
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Failed to connect to server."
        });
    }
};

const deleteMovie = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!id || !Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid Id" });
        }

        const foundMovie = await Movies.findById(id);

        if (!foundMovie) {
            return res.status(404).json({
                message: "Movie not found."
            });
        }

        const deleteMovie = await Movies.deleteMovie(id);

        if (!deleteMovie) {
            return res.status(500).json({
                message: "Failed to delete movie."
            });
        }

        return res.status(200).json({
            message: "Successfully deleted movie."
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Failed to connect to server."
        });
    }
};

function validateTitleGenre(title, genre) {
    if (typeof title !== "string" || title === "" || typeof genre !== "string" || genre === "") {
        return false;
    }

    return true;
}

function validateDuration(duration) {
    if (!Number.isInteger(duration) || duration === "" || duration <= 0) {
        return false;
    }

    return true;
}

function validatePrice(price) {
    if (!Number.isInteger(price) || price === "" || price <= 0) {
        return false;
    }

    return true;
}

function isValidDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const [year, month, day] = value.split("-").map(Number);

    const date = new Date(Date.UTC(year, month - 1, day));

    return (
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day
    );
};

function validateDate(release_date) {
    if (typeof release_date !== "string" || release_date === "" || !isValidDate(release_date)) {
        return false;
    }

    return true;
}

function validateStatus(status) {
    const availableStatuses = ["Open", "Upcoming", "Closed"];

    if (!availableStatuses.includes(status)) {
        return false;
    }

    return true;
}

module.exports = {
    getMoviePage,
    getMovieDetailsPage,
    createMovie,
    updateMovie,
    deleteMovie
};