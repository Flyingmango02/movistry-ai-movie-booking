const bcrypt = require('bcrypt');
const User = require('../models/userModel');

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const validatedEmail = validateEmail(email);
        if (!validatedEmail) {
            return res.status(400).json({
                message: "Invalid email."
            });
        }

        const validatedPassword = validatePassword(password);
        if (!validatedPassword) {
            return res.status(400).json({
                message: "Invalid password."
            });
        }

        const foundUser = await User.getByEmail(email.trim());
        if (!foundUser) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const checkPassword = await bcrypt.compare(password, foundUser.password);
        if (!checkPassword) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Regenerate new session
        await new Promise((resolve, reject) => {
            req.session.regenerate((err) => {
                if (err) {
                    reject(err);
                } else {
                    resolve();
                }
            });
        });

        // Assign userId to session
        req.session.userId = foundUser.id;

        // Save session
        await new Promise((resolve, reject) => {
            req.session.save((err) => {
                if (err) {
                    reject(err);
                } else {
                    resolve();
                }
            });
        });

        console.log("Session successfully saved!");
        console.log("Session ID:", req.sessionID);
        console.log("User ID:", req.session.userId);

        const { password: hashedPassword, ...userData } = foundUser;

        return res.status(200).json({
            message: "Login successful",
            user: userData
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Failed to connect to server."
        });
    }
};

const register = async (req, res) => {
    try {
        const { name, email, phone_num, password } = req.body;

        const validatedName = validateName(name);
        if (!validatedName) {
            return res.status(400).json({
                message: "Invalid name."
            });
        }

        const validatedEmail = validateEmail(email);
        if (!validatedEmail) {
            return res.status(400).json({
                message: "Invalid email."
            });
        }

        const validatedPassword = validatePassword(password);
        if (!validatedPassword) {
            return res.status(400).json({
                message: "Invalid password."
            });
        }

        const validatedPhoneNum = validatePhoneNum(phone_num);
        if (!validatedPhoneNum) {
            return res.status(400).json({
                message: "Invalid phone number."
            });
        }

        // Prevent duplicate emails
        const duplicateEmail = await User.findByEmail(email.trim());
        if (duplicateEmail) {
            return res.status(409).json({
                message: "Email is already in use. Please use another email."
            });
        }

        // Hash password with Bcrypt
        const hashedPassword = await bcrypt.hash(password, 10);

        const newCustomer = new User(name, email, phone_num, "Customer", hashedPassword);
        const result = newCustomer.create();

        if (!result) {
            return res.status(500).json({
                message: "Failed to connect to server."
            });
        }

        return res.status(201).json({
            message: "Successfully created a new account."
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Failed to connect to server."
        });
    }
};

const getMe = (req, res) => {
    try {
        return res.status(200).json({
            user: req.user
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Failed to connect to server."
        });
    }
}

function validateName(name) {
    if (!name.trim() || name.trim() === "" || typeof name !== "string") {
        return false;
    }

    return true;
}

function validateEmail(email) {
    // validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim() || email.trim() === "" || typeof email !== "string" || !emailRegex.test(email.trim())) {
        return false;
    }

    return true;
}

function validatePassword(password) {
    if (!password.trim() || password.trim() === "" || typeof password !== "string") {
        return false;
    }

    return true;
}

function validatePhoneNum(phone_num) {
    if (!phone_num.trim() || phone_num.trim() === "" || typeof phone_num !== "string") {
        return false;
    }

    return true;
}

module.exports = {
    login,
    register,
    getMe
}