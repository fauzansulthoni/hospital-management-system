const express = require("express");

const {
    getAllRoom,
    createRoom,
    updateRoom,
    deleteRoom,
} = require("../controllers/roomController");

const router = express.Router();

// router.get("/", (req, res) => res.send("hello world"));
router.get("/", getAllRoom);
router.post("/", createRoom);
router.put("/:id", updateRoom);
router.delete("/:id", deleteRoom);

module.exports = router;
