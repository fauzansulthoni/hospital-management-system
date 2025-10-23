
const User = require("../models/User");
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Staff = require("../models/Staff");
const getUserWithRole = async (req, res) => {
    const id = req.body._id;
    try {
        const checkUser = await User.findOne({ _id: id }).exec();
        if (!checkUser) {
            return res.status(404).json({
                success: false,
                message: "No user found!",
            });
        }
        const userRoleId = checkUser.userRoleId
        let user;
        switch (checkUser.role) {
            case "patient":
                user = await Patient.findOne({ _id: userRoleId });
                break;
            case "doctor":
                user = await Doctor.findOne({ _id: userRoleId }).populate("department");
                break;
            case "receptionist":
                user = await Staff.findOne({ _id: userRoleId }).populate("department");
                break;
            case "pharmacist":
                user = await Staff.findOne({ _id: userRoleId }).populate("department");
                break;
            case "admin":
                user = await Staff.findOne({ _id: userRoleId }).populate("department");
                break;
            default:
                res.json({
                    success: false,
                    message: "Incorrect role! Please try again!"
                })
        }
        const { _id, name, email, role, photo } = checkUser
        res.status(200).json({
            success: true,
            data: {
                userAccount: { _id, name, email, role, photo },
                userRole: user
            },
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }
}
const getFilteredUsers = async (req, res) => {
    const { page = 1, limit = 10, sort = [] } = req.body;
    // staffId, patientId, roomId,

    const skip = (page - 1) * limit;
    const sortConfig = {};
    sort.forEach(({ field, order }) => {
        sortConfig[field] = order === "asc" ? 1 : -1;
    });

    query = {};

    const pipelineForIndexing = [
        { $match: query },
        { $skip: skip },
        { $limit: limit },
    ];

    const pipeline = [...pipelineForIndexing, { $sort: sortConfig }];

    const [forIndexing, roomAssignment, total] = await Promise.all([
        // User.find(query).skip(skip).limit(limit).sort(sortConfig).populate('staff').populate('patient').populate('room').exec(),
        User.aggregate(pipelineForIndexing),
        User.aggregate(pipeline),
        User.countDocuments(query).exec(),
    ])


    const indexQuery = forIndexing.map((item, i) => ({
        id: item._id,
        rowIndex: skip + i + 1,
    }))
    const indexedUser = roomAssignment.map((item, i) => ({
        ...item,
        rowIndex: indexQuery.find(f => f.id.toString() === item._id.toString())?.rowIndex ?? null
    }))
    res.json({
        success: true,
        data: {
            items: indexedUser,
            total,
        },
    })
}
const updateUser = async (req, res) => {
    try {
        const { _id, name, email, role, userRoleId, photo } = req.body;
        const userSave = await User.findByIdAndUpdate(_id, { name, email, role, userRoleId, photo }, { new: true }).exec();
        if (!userSave) {
            return res.status(404), json({
                success: false,
                message: "User not found"
            })
        }
        const user = await User.findOne({ _id: userSave._id });
        res.status(200).json({
            success: true,
            message: "The user data has been updated",
            data: user
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to update data but some error occured!"
        })
    }

}

const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await User.findByIdAndDelete({ _id: id }).exec();
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "User deleted succesfully",
            data: user
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to delete data but some error occured!"
        })
    }
}


module.exports = { getUserWithRole, getFilteredUsers, updateUser, deleteUser };