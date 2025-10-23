const Staff = require('../models/Staff');
const getAllStaff = async (req, res) => {
    // Sometimes you need to limit this query!
    try {
        const staff = await Staff.find({}).populate('department').exec();

        if (!staff.length) {
            return res.status(404).json({
                success: false,
                message: "No staff found!",
            });
        }
        res.status(200).json({
            success: true,
            data: staff,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }
}
const createStaff = async (req, res) => {
    try {
        const { name, personalId, gender, roles, department, contact } = req.body;
        const newData = new Staff({ name, personalId, gender, roles, department, contact });

        const checkStaff = await Staff.findOne({ personalId }).exec();
        if (checkStaff) return res.json({
            success: false,
            message: "Staff already exists with the same personal Id! Please try again"
        });
        const staffSave = await newData.save()
        const staff = await Staff.findById(staffSave._id).populate('department').exec();
        res.status(200).json({
            success: true,
            message: "New staff data has been added",
            data: staff,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to add new data but some error occured!",
        });
    }
}
const deleteStaff = async (req, res) => {
    try {
        const id = req.params.id;
        const staff = await Staff.findByIdAndDelete({ _id: id }).exec();
        if (!staff) {
            return res.status(404).json({
                success: false,
                message: "Staff not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Staff deleted succesfully",
            data: staff
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to delete data but some error occured!"
        })
    }
}
const updateStaff = async (req, res) => {
    try {
        const id = req.params.id;
        const { name, personalId, gender, roles, department, contact } = req.body;
        const updatedData = { name, personalId, gender, roles, department, contact }
        const staffSave = await Staff.findByIdAndUpdate({ _id: id }, updatedData, { new: true }).exec();
        if (!staffSave) {
            return res.status(404).json({
                success: false,
                message: "Staff not found",
            })
        }
        const staff = await Staff.findById(staffSave._id).populate('department').exec();
        res.status(200).json({
            success: true,
            message: "The staff data has been updated",
            data: staff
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
    getAllStaff,
    createStaff,
    deleteStaff,
    updateStaff,
};
