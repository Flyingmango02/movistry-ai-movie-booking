const Customer = require("../models/customerModel");
const User = require("../models/userModel");

const getCustomersPage = async (req, res) => {
    try {
        const customers = await Customer.findAll();

        return res.status(200).json({ customers });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "An error has occured. Please try again."
        });
    }
};

const getCustomerDetailsPage = async (req, res) => {
    try {
        let id = Number(req.params.id);

        if (!id || !Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid Id" });
        }

        const customer = await Customer.findById(id);

        if (!customer) {
            return res.status(404).json({ message: "Customer not found" });
        }

        return res.status(200).json({ customer });
    } catch (err) {
        console.error(err);

        return res.status(500).json({
            message: "An unexpected error occurred."
        });
    }
};

const createCustomer = async (req, res) => {
    try {
        const { customer } = req.body;

        if (!customer) {
            return res.status(400).json({
                message: "Invalid input"
            });
        }

        const { name, email, phone_num } = customer;

        if (!name || typeof name !== "string" || name === "") {
            return res.status(400).json({
                message: "Invalid name"
            });
        }

        // validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email || typeof email !== "string" || email === "" || !emailRegex.test(email)) {
            return res.status(400).json({
                message: "Invalid email"
            });
        }

        if (!phone_num || typeof phone_num !== "string" || phone_num === "") {
            return res.status(400).json({
                message: "Invalid phone number"
            });
        }

        const newCustomer = new User(name.trim(), email.trim(), phone_num.trim(), "Customer");
        const result = await newCustomer.create();

        if (!result) {
            return res.status(500).json({
                message: "Failed to create new customer."
            });
        }

        return res.status(201).json({
            message: "Successfully create new customer.",
            customer: result
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Failed to connect to server."
        });
    }
};

const deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const customerId = Number(id);

        if (!Number.isInteger(customerId) || customerId <= 0) {
            return res.status(400).json({
                message: "Invalid id."
            });
        }

        const customer = await Customer.findById(id);

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found."
            });
        }

        const result = await Customer.delete(id);

        if (!result) {
            return res.status(500).json({
                message: "Failed to delete customer."
            });
        }

        return res.status(200).json({
            message: "Successfully deleted customer."
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Failed to connect to server",
        });
    }
};

const editCustomer = async (req, res) => {
    try {
        const { id } = req.params;

        const customerId = Number(id);

        if (!customerId || customerId <= 0) {
            return res.status(400).json({
                message: "Invalid id."
            });
        }

        const customer = Customer.findById(customerId);

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        const { name, email, phone_num } = req.body.customer;
        
        if (!name || name === "" || typeof name !== "string") {
            return res.status(400).json({
                message: "Invalid name."
            });
        }

        // validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email || email === "" || typeof email !== "string" || !emailRegex.test(email)) {
            return res.status(400).json({
                message: "Invalid email."
            });
        }

        if (!phone_num || phone_num === "" || typeof phone_num !== "string") {
            return res.status(400).json({
                message: "Invalid phone_num."
            });
        }

        const updatedCustomer = new Customer(name.trim(), email.trim(), phone_num.trim());
        const result = await updatedCustomer.edit(id);

        if (!result) {
            return res.status(500).json({
                message: "Failed to update customer."
            });
        }

        return res.status(200).json({
            message: "Successfully updated customer.",
            customer: result
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Failed to connect to server."
        });
    }
};

module.exports = {
    getCustomersPage,
    getCustomerDetailsPage,
    createCustomer,
    deleteCustomer,
    editCustomer
};