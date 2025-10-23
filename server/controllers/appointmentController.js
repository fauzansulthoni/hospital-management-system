const mongoose = require('mongoose');
const Appointment = require('../models/Appointment');
const MedicalRecord = require('../models/MedicalRecord');
const getAllAppointment = async (req, res) => {

    // Sometimes you need to limit this query!
    try {
        const appointments = await Appointment.find({}).exec();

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

const getFilteredAppointment = async (req, res) => {
    const { startDateRaw, endDateRaw, page = 1, limit = 10, doctorId, patientId, status, sort = [], withMedicalRecord = false } = req.body;
    const skip = (page - 1) * limit;
    const sortConfig = {};
    let sortByNum = true;
    sort.forEach(({ field, order }) => {
        if (field === "patient") {
            sortConfig["patient.name"] = order === "asc" ? 1 : -1;
        } else if (field === "doctor") {
            sortConfig["doctor.name"] = order === "asc" ? 1 : -1;
        } else {
            // field === 'createdAt' && order === 'asc' ? sortByNum = true : sortByNum = false;
            sortConfig[field] = order === "asc" ? 1 : -1;
        }
    });
    sortByNum = sort.some(item => item.field === 'createdAt' && item.order === 'asc');

    query = {};
    if (status) {
        query.status = status;
    }
    if (doctorId) {
        query.doctor = new mongoose.Types.ObjectId(doctorId);
    }
    if (patientId) {
        query.patient = new mongoose.Types.ObjectId(patientId);
    }
    if (startDateRaw || endDateRaw) {
        const now = new Date();
        const startDate = startDateRaw ? new Date(startDateRaw) : new Date("1970-01-01T00:00:00.000Z");
        const endDate = endDateRaw ? new Date(endDateRaw) : now;

        query.appointmentAt = {
            $gte: startDate,
            $lte: endDate,
        };
    }

    const pipelineForIndexing = [
        { $match: query },
        {
            $lookup: {
                from: 'doctors',
                localField: 'doctor',
                foreignField: '_id',
                as: 'doctor',
            },
        },
        { $unwind: '$doctor' },
        {
            $lookup: {
                from: 'patients',
                localField: 'patient',
                foreignField: '_id',
                as: 'patient',
            },
        },
        { $unwind: '$patient' },
        { $skip: skip },
        { $limit: limit },
    ];

    const pipeline = [...pipelineForIndexing, { $sort: sortConfig }];

    const [forIndexing, appointments, total] = await Promise.all([
        // Appointment.find(query).skip(skip).limit(limit).sort(sortConfig).populate('doctor').populate('patient').exec(),
        Appointment.aggregate(pipelineForIndexing),
        Appointment.aggregate(pipeline),
        Appointment.countDocuments(query).exec(),
    ])
    // const indexedAppointment = appointments.map((item, i) => ({
    //     ...item.toObject(),
    //     rowIndex: sortByNum ? skip + i + 1 : total - (i + skip),
    //     // rowIndex: total - (i + skip),
    // }))


    // return res.json({ "indexedUnsortedAppointments": indexedUnsortedAppointments, "appointments": indexedAppointment });
    const indexQuery = forIndexing.map((item, i) => ({
        id: item._id,
        rowIndex: skip + i + 1,
    }))
    const indexedAppointment = appointments.map((item, i) => ({
        ...item,
        rowIndex: indexQuery.find(f => f.id.toString() === item._id.toString())?.rowIndex ?? null
    }))


    if (withMedicalRecord) {
        const AppointmentsWithMedicalRecord = await Promise.all(
            indexedAppointment.map(async (item, i) => ({
                ...item,
                medicalRecord: await MedicalRecord.findOne({ test_result: item._id })
                    .populate({
                        path: "prescription",
                        populate: {
                            path: "medicines.medicine",
                        },
                    })
                    .lean()
            }))
        );


        res.json({
            success: true,
            data: {
                items: AppointmentsWithMedicalRecord,
                total,
            },
        })
    } else {
        res.json({
            success: true,
            data: {
                items: indexedAppointment,
                total,
            },
        })
    }
}


const createAppointment = async (req, res) => {
    try {
        const { patient, doctor, appointmentAt, status } = req.body;
        const newData = Appointment({ patient, doctor, appointmentAt, status });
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
            data: appointment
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
        const { _id, ...updates } = req.body;
        if (Object.keys(updates).length === 0) {
            res.status(500).json({
                success: false,
                message: "No fields provided for update."
            })
        }
        const appointment = await Appointment.findByIdAndUpdate(_id, updates, { new: true }).populate('doctor').populate('patient').exec();
        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found",
            })
        }

        res.status(200).json({
            success: true,
            message: "The appointment data has been updated",
            data: appointment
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
    getFilteredAppointment,
    createAppointment,
    deleteAppointment,
    updateAppointment,
};
