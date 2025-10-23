const express = require("express");

const {
    getAllMedicine,
    createMedicine,
    updateMedicine,
    deleteMedicine,
} = require("../controllers/medicineController");
const { authMiddleware } = require("../controllers/authController");

const router = express.Router();

router.get("/", authMiddleware, getAllMedicine);
router.post("/", authMiddleware, createMedicine);
router.put("/:id", authMiddleware, updateMedicine);
router.delete("/:id", authMiddleware, deleteMedicine);

module.exports = router;
