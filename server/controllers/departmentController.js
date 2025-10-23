const Department = require('../models/Department');
const getAllDepartment = async (req, res) => {

    // Sometimes you need to limit this query!
    try {
        const departments = await Department.find({}).exec();

        if (!departments.length) {
            return res.status(404).json({
                success: false,
                message: "No departments found!",
            });
        }
        res.status(200).json({
            success: true,
            data: departments,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }

}

const getDepartmentById = async (req, res) => {
    const id = req.params.id;
    try {
        const department = await Department.findOne({ _id: id })
        if (!department) {
            return res.status(404).json({
                success: false,
                message: "No departments found!",
            });
        }
        res.status(200).json({
            success: true,
            data: department,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: `Failed to fetch department data with id: ${id}`,
        });
    }
}

const createDepartment = async (req, res) => {
    try {
        const newData = new Department({ department: req.body.department });
        const department = await newData.save()
        res.status(200).json({
            success: true,
            message: "New department data has been added",
            data: department,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to add new data but some error occured!",
        });
    }
}
const deleteDepartment = async (req, res) => {
    try {
        const id = req.params.id;

        const department = await Department.findByIdAndDelete(id).exec(); // ✅ pass id directly

        if (!department) {
            return res.status(404).json({
                success: false,
                message: "Department not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Department deleted successfully",
            data: department, // ✅ return the deleted document or just the id
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "An error occurred while trying to delete the department.",
        });
    }
};
const updateDepartment = async (req, res) => {
    try {
        const id = req.params.id;
        const updatedData = { department: req.body.department };
        const department = await Department.findByIdAndUpdate({ _id: id }, updatedData, { new: true }).exec();
        if (!department) {
            return res.status(404).json({
                success: false,
                message: "Department not found",
            })
        }

        res.status(200).json({
            success: true,
            message: "The department data has been updated",
            data: department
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
    getAllDepartment,
    getDepartmentById,
    createDepartment,
    deleteDepartment,
    updateDepartment,
};
