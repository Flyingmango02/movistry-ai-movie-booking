function checkValidString(value, fieldName, res) {
    if (!value || typeof value !== 'string' || !value.trim()) {
        res.status(400).json({
            message: `Invalid ${fieldName}.`
        });

        return false;
    }

    return true;
}

module.exports = {
    checkValidString
};