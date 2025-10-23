const mongoose = require("mongoose");

const MedicineSchema = new mongoose.Schema(
    {
        name: { type: String, require: true },
        dosage: { type: String, require: true },
        expiry: { type: Date, require: true },
        stock: { type: Number, require: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Medicine", MedicineSchema);

