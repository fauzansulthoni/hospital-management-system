const mongoose = require("mongoose");

const RoomAssignmentSchema = new mongoose.Schema(
    {
        patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', require: true },
        staff: { type: mongoose.Schema.Types.ObjectId, ref: 'Staff', require: true },
        room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', require: true },
        startDate: {
            type: Date,
            default: new Date()
        },
        endDate: {
            type: Date,
            default: new Date()
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("RoomAssignment", RoomAssignmentSchema);
