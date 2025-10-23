const express = require("express");

const {
    getAllPrescription,
    createPrescription,
    updatePrescription,
    deletePrescription,
} = require("../controllers/prescriptionController");

const router = express.Router();

router.get("/", getAllPrescription);
router.post("/", createPrescription);
router.put("/:id", updatePrescription);
router.delete("/:id", deletePrescription);

module.exports = router;
