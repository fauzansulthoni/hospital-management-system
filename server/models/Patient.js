const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            require: true,
        },
        personalId: {
            type: String,
            require: true,
            unique: true,
        },
        DOB: {
            type: Date,
            require: true,
        },
        gender: {
            type: String,
            enum: ['M', 'F'],
            require: true,
        },
        contact: {
            type: String,
            require: true,
        },
        emergencyContact: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model("Patient", PatientSchema);
