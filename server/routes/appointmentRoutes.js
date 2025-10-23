const express = require("express");

const {
    getAllAppointment,
    createAppointment,
    updateAppointment,
    deleteAppointment,
    getFilteredAppointment,
} = require("../controllers/appointmentController");

const router = express.Router();

router.get("/", getAllAppointment);
router.post("/", createAppointment);
router.post("/filtered/", getFilteredAppointment);
router.put("/:id", updateAppointment);
router.delete("/:id", deleteAppointment);

module.exports = router;
