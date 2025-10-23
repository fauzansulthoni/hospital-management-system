const express = require("express");

const {
    getAllDepartment,
    getDepartmentById,
    createDepartment,
    updateDepartment,
    deleteDepartment,
} = require("../controllers/departmentController");

const router = express.Router();

// router.get("/", (req, res) => res.send("hello world"));
router.get("/", getAllDepartment);
router.get("/:id", getDepartmentById);
router.post("/", createDepartment);
router.put("/:id", updateDepartment);
router.delete("/:id", deleteDepartment);

module.exports = router;
