const Patient = require('../models/Patient');
const getAllPatient = async (req, res) => {

    // Sometimes you need to limit this query!
    try {
        const patients = await Patient.find({}).exec();

        if (!patients.length) {
            return res.status(404).json({
                success: false,
                message: "No patients found!",
            });
        }
        res.status(200).json({
            success: true,
            data: patients,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }

}

const getPatientDetail = async (req, res) => {
    const { _id } = req.params.id;
    try {
        const patient = await Patient.findOne(_id).exec();
        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "No patients found!",
            });
        }
        res.status(200).json({
            success: true,
            data: patient,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }
}

const createPatient = async (req, res) => {
    try {
        const { name, personalId, DOB, gender, contact, emergencyContact } = req.body;
        const newData = new Patient({
            name, personalId, DOB, gender, contact, emergencyContact
        });

        const checkPatient = await Patient.findOne({ personalId }).exec();
        if (checkPatient) return res.json({
            success: false,
            message: "Patient already exists with the same personal Id! Please try again"
        });
        const patient = await newData.save()
        res.status(200).json({
            success: true,
            message: "New patient data has been added",
            data: patient,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to add new data but some error occured!",
        });
    }
}
const deletePatient = async (req, res) => {
    try {
        const id = req.params.id;
        const patient = await Patient.findByIdAndDelete({ _id: id }).exec();
        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Patient deleted succesfully",
            data: patient
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to delete data but some error occured!"
        })
    }
}
const updatePatient = async (req, res) => {
    try {
        const id = req.params.id;
        const { name, personalId, DOB, gender, contact, emergencyContact } = req.body;
        const updatedData = { name, personalId, DOB, gender, contact, emergencyContact }
        const patient = await Patient.findByIdAndUpdate({ _id: id }, updatedData, { new: true }).exec();
        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient not found",
            })
        }

        res.status(200).json({
            success: true,
            message: "The patient data has been updated",
            data: patient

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
    getAllPatient,
    getPatientDetail,
    createPatient,
    deletePatient,
    updatePatient,
};
