const mongoose = require("mongoose");

const MedicalRecordSchema = new mongoose.Schema(
    {
        diagnosis: {
            type: String,
            require: true,
        },
        prescription: { type: mongoose.Schema.Types.ObjectId, ref: 'Prescription', require: true },
        test_result: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment', require: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model("MedicalRecord", MedicalRecordSchema);

