require('dotenv').config();

// Import Express
const express = require('express');
const app = express();
const port = process.env.PORT ? process.env.PORT : 3000;

// Middleware
app.use(express.json());

// Session middleware
const sessionConfig = require('./config/session/session');
app.use(sessionConfig);

// Connect to database
const pool = require('./config/db/database');
app.get('/db-health', async (req, res) => {
    try {
        const result = await pool.query("SELECT 1");

        res.status(200).json({
            status: "healthy",
            message: "Connected to database"
        });
    } catch (err) {
        console.error(`Failed to connect to database: ${err}`);

        res.status(500).json({
            status: "unhealthy",
            message: "Failed to connect to database"
        });
    }
});

// Import routes
const apiRoutes = require('./routes');
app.use('/api', apiRoutes);

app.listen(port, () => {
    console.log(`Listening on port: ${port}`);
});