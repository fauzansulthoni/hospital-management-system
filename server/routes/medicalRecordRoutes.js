const express = require("express");

const {
    getAllMedicalRecord,
    createMedicalRecord,
    updateMedicalRecord,
    deleteMedicalRecord,
} = require("../controllers/medicalRecordController");

const router = express.Router();

router.get("/", getAllMedicalRecord);
router.post("/", createMedicalRecord);
router.put("/:id", updateMedicalRecord);
router.delete("/:id", deleteMedicalRecord);

module.exports = router;
