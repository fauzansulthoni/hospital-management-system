const express = require("express");

const {
    getAllAmbulance,
    createAmbulance,
    updateAmbulance,
    deleteAmbulance,
} = require("../controllers/ambulanceController");

const router = express.Router();

// router.get("/", (req, res) => res.send("hello world"));
router.get("/", getAllAmbulance);
router.post("/", createAmbulance);
router.put("/:id", updateAmbulance);
router.delete("/:id", deleteAmbulance);

module.exports = router;
