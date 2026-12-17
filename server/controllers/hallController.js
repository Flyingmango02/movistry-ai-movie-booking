const Hall = require('../models/hallModel');

const getHallsByCinema = async (req, res) => {
    try {
        const { cinemaId } = req.params;
        const numericCinemaId = Number(cinemaId);

        if (!Number.isInteger(numericCinemaId)  || numericCinemaId <= 0) {
            return res.status(400).json({
                message: "Invalid format."
            });
        }

        const halls = await Hall.findByCinemaId(numericCinemaId);

        return res.status(200).json({ halls });

    } catch (err) {
        return res.status(500).json({
            message: "An unexpected error occured."
        });
    }
};

module.exports = {
    getHallsByCinema
}