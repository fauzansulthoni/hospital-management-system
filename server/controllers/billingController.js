const Billing = require('../models/Billing');
const getAllBilling = async (req, res) => {
    // Sometimes you need to limit this query!
    try {
        const billings = await Billing.find({}).populate('patient').exec();

        if (!billings.length) {
            return res.status(404).json({
                success: false,
                message: "No billings found!",
            });
        }
        res.status(200).json({
            success: true,
            data: billings,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }

}
const createBilling = async (req, res) => {
    try {
        const { patient, charge, payment, status, insurance } = req.body;
        const newData = { patient, charge, payment, status, insurance };

        const billing = await newData.save()
        res.status(200).json({
            success: true,
            message: "New billing data has been added",
            data: billing,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to add new data but some error occured!",
        });
    }
}
const deleteBilling = async (req, res) => {
    try {
        const id = req.params.id;
        const billing = await Billing.findByIdAndDelete({ _id: id }).exec();
        if (!billing) {
            return res.status(404).json({
                success: false,
                message: "Billing not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Billing deleted succesfully",
            data: id
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to delete data but some error occured!"
        })
    }
}
const updateBilling = async (req, res) => {
    try {
        const id = req.params.id;
        const { patient, charge, payment, status, insurance } = req.body;
        const updatedData = { patient, charge, payment, status, insurance }
        const billing = await Billing.findByIdAndUpdate({ _id: id }, updatedData, { new: true }).exec();
        if (!billing) {
            return res.status(404).json({
                success: false,
                message: "Billing not found",
                data: billing
            })
        }

        res.status(200).json({
            success: true,
            message: "The billing data has been updated"
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to update data but some error occured!"
        })
    }
}


module.exports = {
    getAllBilling,
    createBilling,
    deleteBilling,
    updateBilling,
};
