import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import departmentReducer from "./departmentSlice";
import ambulanceReducer from "./ambulanceSlice";
import roomReducer from "./roomSlice";
import medicineReducer from "./medicineSlice";
import staffReducer from "./staffSlice";
import patientReducer from "./patientSlice";
import doctorReducer from "./doctorSlice";
import prescriptionReducer from "./prescriptionSlice";
import roomAssignmentReducer from "./roomAssignmentSlice";
import medicalRecordReducer from "./medicalRecordSlice";
import appointmentReducer from "./appointmentSlice";
import userReducer from "./userSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    department: departmentReducer,
    ambulance: ambulanceReducer,
    room: roomReducer,
    medicine: medicineReducer,
    staff: staffReducer,
    patient: patientReducer,
    doctor: doctorReducer,
    prescription: prescriptionReducer,
    roomAssignment: roomAssignmentReducer,
    medicalRecord: medicalRecordReducer,
    appointment: appointmentReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
