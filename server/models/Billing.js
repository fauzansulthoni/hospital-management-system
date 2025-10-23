const mongoose = require("mongoose");

const BillingSchema = new mongoose.Schema(
    {
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Patient',
            required: true,
        },
        charge: {
            type: Number, // Use Number for monetary values
            required: true,
        },
        payment: {
            type: Number, // Amount paid
            default: 0,
        },
        status: {
            type: String,
            enum: ['pending', 'paid', 'partial', 'cancelled'],
            default: 'pending',
        },
        insurance: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model("Billing", BillingSchema);
