const mongoose = require('mongoose');
const RoomAssignment = require('../models/RoomAssignment');
const getAllRoomAssignment = async (req, res) => {

    // Sometimes you need to limit this query!
    try {
        const roomAssignments = await RoomAssignment.find({}).populate('patient').populate('staff').populate('room').exec();

        if (!roomAssignments.length) {
            return res.status(404).json({
                success: false,
                message: "No room assignments found!",
            });
        }
        res.status(200).json({
            success: true,
            data: roomAssignments,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }

}


const getFilteredRoomAssignment = async (req, res) => {
    const { startDateRaw, endDateRaw, page = 1, limit = 10, staffId, patientId, roomId, sort = [] } = req.body;
    // staffId, patientId, roomId,

    const skip = (page - 1) * limit;
    const sortConfig = {};
    sort.forEach(({ field, order }) => {
        if (field === "patient") {
            sortConfig["patient.name"] = order === "asc" ? 1 : -1;
        } else if (field === "staff") {
            sortConfig["staff.name"] = order === "asc" ? 1 : -1;
        } else if (field === "room") {
            sortConfig["room.name"] = order === "asc" ? 1 : -1;
        } else {
            sortConfig[field] = order === "asc" ? 1 : -1;
        }
    });


    query = {};
    if (staffId) {
        query.staff = new mongoose.Types.ObjectId(staffId);;
    }
    if (patientId) {
        query.patient = new mongoose.Types.ObjectId(patientId);;
    }
    if (roomId) {
        query.room = new mongoose.Types.ObjectId(roomId);;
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
                from: 'staffs',
                localField: 'staff',
                foreignField: '_id',
                as: 'staff',
            },
        },
        { $unwind: '$staff' },
        {
            $lookup: {
                from: 'patients',
                localField: 'patient',
                foreignField: '_id',
                as: 'patient',
            },
        },
        { $unwind: '$patient' },
        {
            $lookup: {
                from: 'rooms',
                localField: 'room',
                foreignField: '_id',
                as: 'room',
            },
        },
        { $unwind: '$room' },
        { $skip: skip },
        { $limit: limit },
    ];

    const pipeline = [...pipelineForIndexing, { $sort: sortConfig }];

    const [forIndexing, roomAssignment, total] = await Promise.all([
        // RoomAssignment.find(query).skip(skip).limit(limit).sort(sortConfig).populate('staff').populate('patient').populate('room').exec(),
        RoomAssignment.aggregate(pipelineForIndexing),
        RoomAssignment.aggregate(pipeline),
        RoomAssignment.countDocuments(query).exec(),
    ])


    const indexQuery = forIndexing.map((item, i) => ({
        id: item._id,
        rowIndex: skip + i + 1,
    }))
    const indexedRoomAssignment = roomAssignment.map((item, i) => ({
        ...item,
        rowIndex: indexQuery.find(f => f.id.toString() === item._id.toString())?.rowIndex ?? null
    }))
    res.json({
        success: true,
        data: {
            items: indexedRoomAssignment,
            total,
        },
    })
}

const createRoomAssignment = async (req, res) => {
    try {
        const { patient, staff, room, startDate, endDate } = req.body;
        const newData = RoomAssignment({ patient, staff, room, startDate, endDate });
        const roomAssignmentSave = await newData.save()
        const roomAssignment = await RoomAssignment.findById(roomAssignmentSave._id)
            .populate('patient').populate('staff').populate('room').exec();
        res.status(200).json({
            success: true,
            message: "New room assignment data has been added",
            data: roomAssignment,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to add new data but some error occured!",
        });
    }
}
const deleteRoomAssignment = async (req, res) => {
    try {
        const id = req.params.id;
        const roomAssignment = await RoomAssignment.findByIdAndDelete({ _id: id }).exec();
        if (!roomAssignment) {
            return res.status(404).json({
                success: false,
                message: "Room Assignment not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Room Assignment deleted succesfully",
            data: roomAssignment
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to delete data but some error occured!"
        })
    }
}
const updateRoomAssignment = async (req, res) => {
    try {
        const id = req.params.id;
        const { patient, staff, room, startDate, endDate } = req.body;
        const updatedData = { patient, staff, room, startDate, endDate }
        const roomAssignmentSave = await RoomAssignment.findByIdAndUpdate({ _id: id }, updatedData, { new: true }).exec();
        if (!roomAssignmentSave) {
            return res.status(404).json({
                success: false,
                message: "Room Assignment not found",
            })
        }
        const roomAssignment = await RoomAssignment.findById(roomAssignmentSave._id)
            .populate('patient').populate('staff').populate('room').exec();


        res.status(200).json({
            success: true,
            message: "The room assignment data has been updated",
            data: roomAssignment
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
    getAllRoomAssignment,
    getFilteredRoomAssignment,
    createRoomAssignment,
    deleteRoomAssignment,
    updateRoomAssignment,
};
