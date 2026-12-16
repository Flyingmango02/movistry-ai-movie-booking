const allowedPermissions = require('../config/permission/permissions');

const authorize = (...permissions) => {
    return (req, res, next) => {
        const user = req.user;
        if (!user) {
            return res.status(401).json({
                message: "Authenication required, please log in."
            });
        }

        if (!user.role || !permissions.every(permission => allowedPermissions[user.role].includes(permission))) {
            return res.status(403).json({
                message: "Permission denied."
            });
        }

        next();
    }
};

module.exports = authorize;