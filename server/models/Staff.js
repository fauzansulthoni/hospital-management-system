const mongoose = require("mongoose");

const StaffSchema = new mongoose.Schema(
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
        gender: {
            type: String,
            enum: ['M', 'F'],
            require: true,
        },
        department: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Department',
            require: true,
        },
        contact: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model("Staff", StaffSchema);
