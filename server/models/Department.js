const mongoose = require("mongoose");

const DepartmentSchema = new mongoose.Schema(
    {
        department: { type: String, require: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Department", DepartmentSchema);
