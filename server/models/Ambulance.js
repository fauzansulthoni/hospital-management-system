const mongoose = require("mongoose");

const AmbulanceSchema = new mongoose.Schema(
    {
        vehicle: { type: String, require: true },
        availability: { type: String, enum: ["Standby", "On Duty", "Out of Service"], require: true },
        driverAssignment: { type: String, require: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Ambulance", AmbulanceSchema);
