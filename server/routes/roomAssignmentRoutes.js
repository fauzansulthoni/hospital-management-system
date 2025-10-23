const express = require("express");

const {
    getAllRoomAssignment,
    getFilteredRoomAssignment,
    createRoomAssignment,
    updateRoomAssignment,
    deleteRoomAssignment,
} = require("../controllers/roomAssignmentController");

const router = express.Router();

// router.get("/", (req, res) => res.send("hello world"));
router.get("/", getAllRoomAssignment);
router.post("/filtered/", getFilteredRoomAssignment);
router.post("/", createRoomAssignment);
router.put("/:id", updateRoomAssignment);
router.delete("/:id", deleteRoomAssignment);

module.exports = router;
