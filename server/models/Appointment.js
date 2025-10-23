const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema(
    {
        patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
        doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
        appointmentAt: {
            type: Date,
            require: true
        },
        status: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model("Appointment", AppointmentSchema);


