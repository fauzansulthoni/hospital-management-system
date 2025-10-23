const Appointment = require('../models/Appointment');
const getAllAppointment = async (req, res) => {
    // Sometimes you need to limit this query!
    try {
        const appointments = await Appointment.find({}).populate('patient').populate('doctor').exec();

        if (!appointments.length) {
            return res.status(404).json({
                success: false,
                message: "No appointments found!",
            });
        }
        res.status(200).json({
            success: true,
            data: appointments,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }

}
const createAppointment = async (req, res) => {
    try {
        const { patient, doctor, appointmentAt, status } = req.body;
        const newData = { patient, doctor, appointmentAt, status };

        const appointment = await newData.save()
        res.status(200).json({
            success: true,
            message: "New appointment data has been added",
            data: appointment,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to add new data but some error occured!",
        });
    }
}
const deleteAppointment = async (req, res) => {
    try {
        const id = req.params.id;
        const appointment = await Appointment.findByIdAndDelete({ _id: id }).exec();
        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Appointment deleted succesfully",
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
const updateAppointment = async (req, res) => {
    try {
        const id = req.params.id;
        const { patient, doctor, appointmentAt, status } = req.body;
        const updatedData = { patient, doctor, appointmentAt, status }
        const appointment = await Appointment.findByIdAndUpdate({ _id: id }, updatedData, { new: true }).exec();
        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found",
                data: appointment
            })
        }

        res.status(200).json({
            success: true,
            message: "The appointment data has been updated"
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
    getAllAppointment,
    createAppointment,
    deleteAppointment,
    updateAppointment,
};
