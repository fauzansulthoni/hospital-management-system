const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema(
    {
        name: { type: String, require: true },
        personalId: {
            type: String,
            require: true,
            unique: true,
        },
        gender: {
            type: String,
            enum: ['M', 'F'],
            require: true,
        },
        speciality: { type: String, require: true },
        department: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Department',
            require: true,
        },
        contact: { type: String, require: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Doctor", DoctorSchema);
