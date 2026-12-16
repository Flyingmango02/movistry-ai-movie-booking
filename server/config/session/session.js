const pool = require('../db/database');
const session = require('express-session');
const pgSession = require('connect-pg-simple')(session);

const sessionConfig = session({
    store: new pgSession({
        pool: pool,
        createTableIfMissing: true
    }),
    secret: process.env.SECRET_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 1000 * 60 * 60 * 24
    }
});

module.exports = sessionConfig;