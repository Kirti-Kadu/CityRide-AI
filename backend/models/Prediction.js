
const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema({
    season: Number,
    yr: Number,
    mnth: Number,
    hr: Number,
    holiday: Number,
    weekday: Number,
    workingday: Number,
    weathersit: Number,
    temp: Number,
    atemp: Number,
    hum: Number,
    windspeed: Number,

    predictedDemand: Number

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "Prediction",
    predictionSchema
);
