const mongoose = require("mongoose");

const AmbulanceUsageSchema = new mongoose.Schema(
    {
        patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
        ambulance: { type: mongoose.Schema.Types.ObjectId, ref: 'Ambulance', required: true },
        pickup: {
            type: String,
            require: true,
        },
        time: {
            type: Date,
            default: new Date()
        },
        dropoff: {
            type: String,
            require: true,
        },
        status: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model("AmbulanceUsage", AmbulanceUsageSchema);


