const MedicalRecord = require('../models/MedicalRecord');
const getAllMedicalRecord = async (req, res) => {

    // Sometimes you need to limit this query!
    try {
        const medicalRecords = await MedicalRecord.find({}).populate('prescription').populate('test_result').exec();

        if (!medicalRecords.length) {
            return res.status(404).json({
                success: false,
                message: "No medicalRecords found!",
            });
        }
        res.status(200).json({
            success: true,
            data: medicalRecords,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }
}


const createMedicalRecord = async (req, res) => {
    try {
        const { diagnosis, prescription, test_result } = req.body;
        const newData = new MedicalRecord({ diagnosis, prescription, test_result });
        const medicalRecordSave = await newData.save()
        const medicalRecord = await MedicalRecord.findOne({ _id: medicalRecordSave._id }).populate('prescription').populate('test_result').exec();
        res.status(200).json({
            success: true,
            message: "New Medical Record data has been added",
            data: medicalRecord,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to add new data but some error occured!",
        });
    }
}
const deleteMedicalRecord = async (req, res) => {
    try {
        const id = req.params.id;
        const medicalRecord = await MedicalRecord.findByIdAndDelete({ _id: id }).exec();
        if (!medicalRecord) {
            return res.status(404).json({
                success: false,
                message: "Medical Record not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Medical Record deleted succesfully",
            data: medicalRecord
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to delete data but some error occured!"
        })
    }
}
const updateMedicalRecord = async (req, res) => {
    try {
        const id = req.params.id;
        const { diagnosis, prescription, test_result } = req.body;
        const updatedData = { diagnosis, prescription, test_result }
        const medicalRecordSave = await MedicalRecord.findByIdAndUpdate({ _id: id }, updatedData, { new: true }).exec();
        if (!medicalRecordSave) {
            return res.status(404).json({
                success: false,
                message: "Medical Record not found",

            })
        }
        const medicalRecord = await MedicalRecord.findOne({ _id: medicalRecordSave._id }).populate('prescription').populate('test_result').exec();
        res.status(200).json({
            success: true,
            message: "The medical Record data has been updated",
            data: medicalRecord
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
    getAllMedicalRecord,
    createMedicalRecord,
    deleteMedicalRecord,
    updateMedicalRecord,
};
