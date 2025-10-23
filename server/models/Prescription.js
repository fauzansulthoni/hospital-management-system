const mongoose = require("mongoose");

const PrescriptionSchema = new mongoose.Schema(
    {
        doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
        patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
        medicines: [{
            medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine', required: true },
            dosage: String,
            duration: String
        }],
        prescribedAt: { type: Date, default: Date.now }
    }
);

module.exports = mongoose.model("Prescription", PrescriptionSchema);


