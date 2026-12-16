const User = require('../models/userModel');

const authenticate = async (req, res, next) => {
    try {
        const userId = req.session.userId;
        if (!userId) {
            return res.status(401).json({
                message: "Authenication required, please log in."
            });
        }

        const user = await User.getById(userId);
        if (!user) {
            return res.status(401).json({
                message: "User no longer exists."
            });
        }
        
        req.user = user;

        next();
    } catch (err) {
        next(err);
    }
};

module.exports = authenticate;