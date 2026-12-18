const Cinema = require('../models/cinemaModel');
const { checkValidString } = require('../utils/validation');

const getCinemas = async (req, res) => {
    try {
        const cinemas = await Cinema.findAll();

        return res.status(200).json({ cinemas });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "An error has occured. Please try again."
        });
    }
}

const createCinema = async (req, res) => {
    try {
        const { cinema } = req.body;

        if (!cinema) {
            return res.status(400).json({
                message: "Invalid request."
            });
        }

        const { name, city, state, address } = cinema;

        if (!checkValidString(name, "name", res)) return;
        if (!checkValidString(city, "city", res)) return;
        if (!checkValidString(state, "state", res)) return;
        if (!checkValidString(address, "address", res)) return;

        const existingCinemaName = await Cinema.findByName(name.trim());
        if (existingCinemaName) {
            return res.status(409).json({
                message: "A cinema with this name already exists."
            });
        }

        const newCinema = new Cinema(name.trim(), city.trim(), state.trim(), address.trim(), "Active");
        const result = await newCinema.create();

        if (!result) {
            return res.status(500).json({
                message: "Failed to create cinema."
            });
        }

        return res.status(201).json({
            message: "Successfully created new cinema.",
            cinema: result
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "An error has occured. Please try again."
        });
    }
};

module.exports = {
    getCinemas,
    createCinema
}