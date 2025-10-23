const Doctor = require('../models/Doctor');
const getAllDoctor = async (req, res) => {
    // Sometimes you need to limit this query!
    try {
        const doctors = await Doctor.find({}).exec();

        if (!doctors.length) {
            return res.status(404).json({
                success: false,
                message: "No doctors found!",
            });
        }
        res.status(200).json({
            success: true,
            data: doctors,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }
}
const createDoctor = async (req, res) => {
    try {
        const { name, personalId, gender, speciality, department, contact } = req.body;
        const newData = new Doctor({ name, personalId, gender, speciality, department, contact });

        const checkDoctor = await Doctor.findOne({ personalId }).exec();
        if (checkDoctor) return res.json({
            success: false,
            message: "Doctor already exists with the same personal Id! Please try again"
        });
        const doctor = await newData.save()
        res.status(200).json({
            success: true,
            message: "New doctor data has been added",
            data: doctor,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to add new data but some error occured!",
        });
    }
}
const deleteDoctor = async (req, res) => {
    try {
        const id = req.params.id;
        const doctor = await Doctor.findByIdAndDelete({ _id: id }).exec();
        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Doctor deleted succesfully",
            data: doctor
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to delete data but some error occured!"
        })
    }
}
const updateDoctor = async (req, res) => {
    try {
        const id = req.params.id;
        const { name, personalId, gender, speciality, department, contact } = req.body;
        const updatedData = { name, personalId, gender, speciality, department, contact }
        const doctor = await Doctor.findByIdAndUpdate({ _id: id }, updatedData, { new: true }).exec();
        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found",
            })
        }

        res.status(200).json({
            success: true,
            message: "The doctor data has been updated",
            data: doctor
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
    getAllDoctor,
    createDoctor,
    deleteDoctor,
    updateDoctor,
};
