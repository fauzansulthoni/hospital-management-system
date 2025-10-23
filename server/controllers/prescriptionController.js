const Prescription = require('../models/Prescription');
const getAllPrescription = async (req, res) => {

    // Sometimes you need to limit this query!
    try {
        const prescriptions = await Prescription.find({}).populate('doctor').populate('patient').populate('medicines.medicine').exec();

        if (!prescriptions.length) {
            return res.status(404).json({
                success: false,
                message: "No prescriptions found!",
            });
        }
        res.status(200).json({
            success: true,
            data: prescriptions,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }

}
const createPrescription = async (req, res) => {
    try {
        const { doctor, patient, medicines, prescribedAt } = req.body;
        const newData = new Prescription({ doctor, patient, medicines, prescribedAt });
        const prescriptionSave = await newData.save();
        const prescription = await Prescription.findById(prescriptionSave._id)
            .populate('doctor')
            .populate('patient')
            .populate('medicines.medicine')
            .exec();
        res.status(200).json({
            success: true,
            message: "New prescription data has been added",
            data: prescription,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to add new data but some error occured!",
            error: error
        });
    }
}
const deletePrescription = async (req, res) => {
    try {
        const id = req.params.id;
        const prescription = await Prescription.findByIdAndDelete({ _id: id }).exec();
        if (!prescription) {
            return res.status(404).json({
                success: false,
                message: "Prescription not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Prescription deleted succesfully",
            data: prescription
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to delete data but some error occured!"
        })
    }
}
const updatePrescription = async (req, res) => {
    try {
        const id = req.params.id;
        const { doctor, patient, medicines, prescribedAt } = req.body;
        const updatedData = { doctor, patient, medicines, prescribedAt };
        const prescriptionSave = await Prescription.findByIdAndUpdate({ _id: id }, updatedData, { new: true }).exec();
        if (!prescriptionSave) {
            return res.status(404).json({
                success: false,
                message: "Prescription not found",
            })
        }
        const prescription = await Prescription.findById(prescriptionSave._id)
            .populate('doctor')
            .populate('patient')
            .populate('medicines.medicine')
            .exec();
        res.status(200).json({
            success: true,
            message: "The prescription data has been updated",
            data: prescription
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
    getAllPrescription,
    createPrescription,
    deletePrescription,
    updatePrescription,
};
