const express = require("express");

const {
    getUserWithRole,
    getFilteredUsers,
    updateUser,
    deleteUser,
} = require("../controllers/userController");

const router = express.Router();

router.post("/profile", getUserWithRole);
router.post("/filtered", getFilteredUsers);
router.put("/profile", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;
