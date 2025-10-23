const Medicine = require('../models/Medicine');
const getAllMedicine = async (req, res) => {

    // Sometimes you need to limit this query!
    try {
        const medicines = await Medicine.find({}).exec();

        if (!medicines.length) {
            return res.status(404).json({
                success: false,
                message: "No medicines found!",
            });
        }
        res.status(200).json({
            success: true,
            data: medicines,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }

}
const createMedicine = async (req, res) => {
    try {
        const { name, dosage, expiry, stock } = req.body;
        const newData = new Medicine({ name, dosage, expiry, stock });
        const medicine = await newData.save()
        res.status(200).json({
            success: true,
            message: "New medicine data has been added",
            data: medicine,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to add new data but some error occured!",
        });
    }
}
const deleteMedicine = async (req, res) => {
    try {
        const id = req.params.id;
        const medicine = await Medicine.findByIdAndDelete({ _id: id }).exec();
        if (!medicine) {
            return res.status(404).json({
                success: false,
                message: "Medicine not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Medicine deleted succesfully",
            data: medicine
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to delete data but some error occured!"
        })
    }
}
const updateMedicine = async (req, res) => {
    try {
        const id = req.params.id;
        const { name, dosage, expiry, stock } = req.body;
        const updatedData = { name, dosage, expiry, stock }
        const medicine = await Medicine.findByIdAndUpdate({ _id: id }, updatedData, { new: true }).exec();
        if (!medicine) {
            return res.status(404).json({
                success: false,
                message: "Medicine not found",
            })
        }

        res.status(200).json({
            success: true,
            message: "The medicine data has been updated",
            data: medicine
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
    getAllMedicine,
    createMedicine,
    deleteMedicine,
    updateMedicine,
};
