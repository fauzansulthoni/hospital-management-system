const express = require("express");

const {
    getAllDoctor,
    createDoctor,
    updateDoctor,
    deleteDoctor,
} = require("../controllers/doctorController");

const router = express.Router();

router.get("/", getAllDoctor);
router.post("/", createDoctor);
router.put("/:id", updateDoctor);
router.delete("/:id", deleteDoctor);

module.exports = router;
