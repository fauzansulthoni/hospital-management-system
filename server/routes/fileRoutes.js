const express = require("express");
const multer = require("multer")
const upload = multer({ dest: 'uploads/' });

const {
    uploadProfileImage,
} = require("../controllers/fileController");

const router = express.Router();

// router.get("/", (req, res) => res.send("hello world"));
router.post("/upload", upload.single('image'), uploadProfileImage);
module.exports = router;
