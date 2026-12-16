const Cinema = require('../models/cinemaModel');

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

module.exports = {
    getCinemas
}