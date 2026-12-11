// Name: Jesyriel Miles A. Pepito
// HANDS ON ACTIVITY - ITE 400

// Importing required modules.
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

// This will connect to the PORT from the .env file.
const PORT = process.env.PORT || 3000;

// Enable CORS for cross-origin requests and parse incoming JSON payloads.
app.use(cors());
app.use(express.json());

// Health check endpoint to verify that the middleware service is running.
app.get('/api/health', (req, res) => {
    res.status(200),json({
        status: "OK",
        message: "SIA <Jesyriel Miles A. Pepito> Middleware Operational",
        timestamp: new Date().toISOString(), 
    });
});

// Start the Express server and log the active port once ready.
app.listen(PORT, () =>
    console.log(`<Jesyriel Miles A. Pepito>'s Server running in Port ${PORT}`), 
);