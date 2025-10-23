const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const cors = require('cors');
require('dotenv').config();

const authRouter = require("./routes/authRoutes");
const departmentRouter = require("./routes/departmentRoutes");
const ambulanceRouter = require("./routes/ambulanceRoutes");
const roomRouter = require("./routes/roomRoutes");
const medicineRouter = require("./routes/medicineRoutes");
const staffRouter = require("./routes/staffRoutes");
const doctorRouter = require("./routes/doctorRoutes");
const patientRouter = require("./routes/patientRoutes");
const prescriptionRouter = require("./routes/prescriptionRoutes");
const roomAssignmentRouter = require("./routes/roomAssignmentRoutes");
const medicalRecordRouter = require("./routes/medicalRecordRoutes");
const appointmentRouter = require("./routes/appointmentRoutes");
const userRouter = require("./routes/userRoutes");
const fileRouter = require("./routes/fileRoutes");

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((error) => console.log(error));

const app = express();

app.use(cors({
    origin: "http://localhost:4173",
    methods: ["GET", "POST", "DELETE", "PUT"],
    allowedHeaders: [
        "Content-Type",
        "Authorization",
        "Cache-Control",
        "Expires",
        "Pragma",
    ],
    credentials: true,
}));

app.use(cookieParser());
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/admin/department", departmentRouter);
app.use("/api/admin/ambulance", ambulanceRouter);
app.use("/api/admin/room", roomRouter);
app.use("/api/admin/medicine", medicineRouter);
app.use("/api/admin/staff", staffRouter);
app.use("/api/admin/patient", patientRouter);
app.use("/api/admin/doctor", doctorRouter);
app.use("/api/admin/prescription", prescriptionRouter);
app.use("/api/admin/roomAssignment", roomAssignmentRouter);
app.use("/api/admin/medicalRecord", medicalRecordRouter);
app.use("/api/admin/appointment", appointmentRouter);
app.use("/api/doctor/appointment", appointmentRouter);
app.use("/api/user", userRouter);
app.use("/api/image/", fileRouter);
app.use('/uploads', express.static('uploads'));

module.exports = app;