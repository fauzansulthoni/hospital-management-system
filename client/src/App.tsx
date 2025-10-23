// import { CssBaseline, ThemeProvider } from "@mui/material";

import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { useThemeContext } from "./theme/ThemeContextProvider";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { lazy, useEffect } from "react";
import { checkAuth, refreshToken, setUser } from "./store/authSlice";
import { AuthStorage } from "./config/AuthStorage";
import CheckAuth from "./config/CheckAuth";
import UserActivation from "./pages/admin/User/UserActivation";

const PatientRecentWard = lazy(
  () => import("./pages/patient/RecentWard/RecentWard")
);
const PatientMedicalRecord = lazy(
  () => import("./pages/patient/MedicalRecord/MedicalRecord")
);
const ReceptionistLayout = lazy(
  () => import("./components/layout/receptionist/ReceptionistLayout")
);
const Profile = lazy(() => import("./pages/user/Profile/Profile"));
const Home = lazy(() => import("./pages/admin/Home"));
const Login = lazy(() => import("./pages/auth/Login"));
const Register = lazy(() => import("./pages/auth/Register"));
const Layout = lazy(() => import("./components/layout/starter/Layout"));
const Doctor = lazy(() => import("./pages/admin/Doctor/Doctor"));
const Department = lazy(() => import("./pages/admin/Department/Department"));
const Staff = lazy(() => import("./pages/admin/Staff/Staff"));


const AuthLayout = lazy(() => import("./pages/auth/AuthLayout"));
const Unauthorised = lazy(() => import("./pages/common/Unauthorised"));
const PharmachistLayout = lazy(
  () => import("./components/layout/pharmacist/PharmacistLayout")
);
const PharmachistMedicine = lazy(
  () => import("./pages/pharmacist/Medicine/Medicine")
);
const DoctorLayout = lazy(
  () => import("./components/layout/doctor/DoctorLayout")
);
const PatientLayout = lazy(
  () => import("./components/layout/patient/PatientLayout")
);
const DoctorCurrentTask = lazy(
  () => import("./pages/doctor/CurrentTask/CurrentTask")
);
const DoctorRecentTask = lazy(
  () => import("./pages/doctor/RecentTask/RecentTask")
);
const DoctorPatientDetail = lazy(
  () => import("./pages/doctor/Detail/PatientDetail")
);
const ReceptionistPatient = lazy(
  () => import("./pages/receptionist/Patient/Patient")
);
const ReceptionistWard = lazy(() => import("./pages/receptionist/Ward/Ward"));

function App() {
  const { theme } = useThemeContext();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const rememberMe = localStorage.getItem("rememberMe") === "true";
  const token = AuthStorage.checkAuthToken();
  useEffect(() => {
    if (token) {
      dispatch(refreshToken())
        .then((action) => {
          if (action.payload.clientToken) {
            AuthStorage.setToken(action.payload.clientToken, rememberMe);
          }
        })
        .catch((error) => {
          console.error("Error refreshing token:", error);
          AuthStorage.clearToken();
          dispatch(setUser(null));
        });
    }
    dispatch(checkAuth());
  }, [dispatch]);

  // console.log("isAuthenticated:", isAuthenticated);
  // if (isLoading) return <h1>Loading....</h1>;
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route
          path="/"
          element={<CheckAuth isAuthenticated={isAuthenticated} user={user} />}
        />
        <Route
          path="/auth"
          element={
            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
              <AuthLayout />
            </CheckAuth>
          }
        >
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        <Route
          path="/pharmacist"
          element={
            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
              <PharmachistLayout />
            </CheckAuth>
          }
        >
          <Route path="home" element={<Home />}></Route>
          <Route path="dashboard" element={<Home />}></Route>
          <Route path="medicine" element={<PharmachistMedicine />}></Route>
          <Route path="profile" element={<Profile />}></Route>
        </Route>

        <Route
          path="/doctor"
          element={
            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
              <DoctorLayout />
            </CheckAuth>
          }
        >
          <Route path="dashboard" element={<Home />}></Route>
          <Route path="home" element={<Home />}></Route>
          <Route path="current-task" element={<DoctorCurrentTask />}></Route>
          <Route path="recent-task" element={<DoctorRecentTask />}></Route>
          <Route path="profile" element={<Profile />}></Route>
          <Route
            path="patient-detail"
            element={<DoctorPatientDetail />}
          ></Route>
        </Route>

        <Route
          path="/receptionist"
          element={
            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
              <ReceptionistLayout />
            </CheckAuth>
          }
        >
          <Route path="dashboard" element={<Home />}></Route>
          <Route path="home" element={<Home />}></Route>
          <Route path="patient" element={<ReceptionistPatient />}></Route>
          <Route
            path="patient-detail"
            element={<DoctorPatientDetail />}
          ></Route>
          <Route path="ward" element={<ReceptionistWard />}></Route>
          <Route path="profile" element={<Profile />}></Route>
        </Route>

        <Route
          path="/patient"
          element={
            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
              <PatientLayout />
            </CheckAuth>
          }
        >
          <Route path="dashboard" element={<Home />}></Route>
          <Route path="home" element={<Home />}></Route>
          <Route
            path="medical-record"
            element={<PatientMedicalRecord />}
          ></Route>
          <Route path="recent-ward" element={<PatientRecentWard />}></Route>
          <Route path="profile" element={<Profile />}></Route>
          <Route path="patient-detail" element={<Profile />}></Route>
        </Route>

        <Route
          path="/admin"
          element={
            <CheckAuth isAuthenticated={isAuthenticated} user={user}>
              <Layout />
            </CheckAuth>
          }
        >
          <Route path="dashboard" element={<Home />}></Route>
          <Route path="home" element={<Home />}></Route>
          <Route path="doctor" element={<Doctor />}></Route>
          <Route path="staff" element={<Staff />}></Route>
          <Route path="user-activation" element={<UserActivation />}></Route>
          <Route path="profile" element={<Profile />}></Route>
          <Route path="department" element={<Department />}></Route>
        </Route>

        <Route path="/unauthorised" element={<Unauthorised />}></Route>
      </Routes>
    </ThemeProvider>
  );
}

export default App;
