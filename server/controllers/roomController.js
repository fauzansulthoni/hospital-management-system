const Room = require('../models/Room');
const getAllRoom = async (req, res) => {

    // Sometimes you need to limit this query!
    try {
        const rooms = await Room.find({}).exec();

        if (!rooms.length) {
            return res.status(404).json({
                success: false,
                message: "No rooms found!",
            });
        }
        res.status(200).json({
            success: true,
            data: rooms,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }

}
const createRoom = async (req, res) => {
    try {
        const { name, type, status, capacity } = req.body;
        const newData = Room({ name, type, status, capacity });
        const room = await newData.save()
        res.status(200).json({
            success: true,
            message: "New room data has been added",
            data: room,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to add new data but some error occured!",
        });
    }
}
const deleteRoom = async (req, res) => {
    try {
        const id = req.params.id;
        const room = await Room.findByIdAndDelete({ _id: id }).exec();
        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Room deleted succesfully",
            data: room
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to delete data but some error occured!"
        })
    }
}
const updateRoom = async (req, res) => {
    try {
        const id = req.params.id;
        const { name, type, status, capacity } = req.body;
        const updatedData = { name, type, status, capacity }
        const room = await Room.findByIdAndUpdate({ _id: id }, updatedData, { new: true }).exec();
        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found",
            })
        }

        res.status(200).json({
            success: true,
            message: "The room data has been updated",
            data: room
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
    getAllRoom,
    createRoom,
    deleteRoom,
    updateRoom,
};
