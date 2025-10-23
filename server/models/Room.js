const mongoose = require("mongoose");

const RoomSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        type: {
            type: String,
            enum: ['ICU', 'ward'],
            required: true,
        }, //ICU/ward
        status: {
            type: String,
            enum: ['Available', 'Occupied', 'Out of Service'],
            required: true,
        }, //available/occupied
        capacity: {
            type: Number,
            default: 1,
            required: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Room", RoomSchema);
