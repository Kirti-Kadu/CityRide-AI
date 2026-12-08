const connectDB = require("./config/db");
const express = require("express");
const cors = require("cors");
const Prediction = require("./models/Prediction");
require("dotenv").config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "CityRide AI Backend is running successfully!"
    });
});

// Server
const PORT = process.env.PORT || 5000;


const axios = require("axios");

// ML Prediction Route
// app.post("/api/predict", async (req, res) => {
//     try {
//         const response = await axios.post(
//             `${process.env.ML_API_URL}/predict`,
//             req.body
//         );

//         res.json({
//             success: true,
//             prediction: response.data.predicted_demand,
//             unit: response.data.unit
//         });

//     } catch (error) {
//         console.error("Prediction Error:", error.message);

//         res.status(500).json({
//             success: false,
//             message: "Unable to get prediction from ML model"
//         });
//     }
// });

app.post("/api/predict", async (req, res) => {
    try {
        // Get prediction from FastAPI
        const response = await axios.post(
            `${process.env.ML_API_URL}/predict`,
            req.body
        );

        const predictedDemand =
            response.data.predicted_demand;

        // Save prediction in MongoDB
        const newPrediction = await Prediction.create({
            ...req.body,
            predictedDemand: predictedDemand
        });

        res.json({
            success: true,
            prediction: predictedDemand,
            unit: "bikes",
            saved: true,
            id: newPrediction._id
        });

    } catch (error) {
        console.error("Prediction Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Prediction or database saving failed"
        });
    }
});


// Get Prediction History
app.get("/api/history", async (req, res) => {
    try {
        const history = await Prediction.find()
            .sort({ createdAt: -1 })
            .limit(50);

        res.json({
            success: true,
            total: history.length,
            history: history
        });

    } catch (error) {
        console.error("History Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to fetch prediction history"
        });
    }
});



app.listen(PORT, () => {
    console.log(`CityRide Backend running on port ${PORT}`);
});



