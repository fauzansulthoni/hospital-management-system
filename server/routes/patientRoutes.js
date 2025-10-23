const express = require("express");

const {
    getAllPatient,
    getPatientDetail,
    createPatient,
    updatePatient,
    deletePatient,
} = require("../controllers/patientController");

const router = express.Router();

router.get("/", getAllPatient);
router.get("/detail/:id", getPatientDetail);
router.post("/", createPatient);
router.put("/:id", updatePatient);
router.delete("/:id", deletePatient);

module.exports = router;
