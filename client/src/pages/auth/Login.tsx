import { ChevronLeft } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormLabel,
  // MenuItem,
  // Select,
  TextField,
  Typography,
} from "@mui/material";
import { useThemeContext } from "../../theme/ThemeContextProvider";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { loginUser, setUser } from "../../store/authSlice";
import { useAppDispatch } from "../../store/hooks";
import { AuthStorage } from "../../config/AuthStorage";
// import { ThemeProvider } from "@mui/material/styles";
// import goggle from "/images/brand/brand-05.svg";
// import facebook from "/images/brand/brand-02.svg";
// import logo from "/images/logo/logo-dark.svg";

// const GoogleIcon = () => <img src={goggle} alt="Google" />;
// const FacebookIcon = () => <img src={facebook} alt="Facebook" />;
const initialState = {
  email: "",
  password: "",
  role: "patient",
};

// const roles = ["admin", "doctor", "patient", "pharmachist", "receptionist"];

const Login = () => {
  const { theme } = useThemeContext();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialState);
  const [rememberMe, setRememberMe] = useState(false);
  const location = useLocation();
  const { success, message } = location.state || { success: true, message: "" };
  const [serverResponse, setServerResponse] = useState({ success, message });
  const handleSubmit = () => {
    dispatch(loginUser(formData)).then((data) => {
      if (data?.payload?.success) {
        dispatch(setUser(data.payload.user));
        AuthStorage.setToken(data.payload.token, rememberMe);
        navigate(`/${data.payload.user.role}/dashboard`);
      } else {
        const { success, message } = data?.payload;
        setServerResponse({ success, message });
      }
    });
  };
  const [isValidEmail, setIsValidEmail] = useState({
    state: true,
    message: "",
  });
  // function toTitleCase(str: string) {
  //   return str
  //     .toLowerCase()
  //     .split(" ")
  //     .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  //     .join(" ");
  // }

  return (
    <>
      <Box
        sx={{
          height: "64px",
          paddingInline: "24px",
          width: "100%",
          display: "flex",
          justifyContent: "start",
          alignItems: "end",
        }}
      >
        <Button
          variant="text"
          startIcon={<ChevronLeft />}
          sx={{
            color: theme.palette.grey[600],
            textTransform: "none",
            "&:hover": {
              backgroundColor: "transparent",
              color: theme.palette.grey[800],
            },
          }}
        >
          Back to dashboard
        </Button>
      </Box>
      <Box
        sx={{
          height: "calc(100dvh - 64px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            height: "100%",
            width: "100%",
            padding: "24px",
            // background: "red",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: "30px",
              fontWeight: "bold",
              alignSelf: "start",
            }}
          >
            Sign In
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              fontSize: "14px",
              color: theme.palette.grey[500],
              fontWeight: "600",
              alignSelf: "start",
              marginBottom: "12px",
            }}
          >
            Enter your email and password to sign in!
          </Typography>
          {/* <Box
            sx={{
              display: "flex",
              flexDirection: {
                xs: "column",
                sm: "row",
              },
              gap: "12px",
              width: "100%",
            }}
          >
            <Button
              startIcon={<GoogleIcon />}
              variant="contained"
              size="large"
              fullWidth={true}
              sx={{
                fontSize: "14px",
                color: theme.palette.grey[600],
                backgroundColor: theme.palette.grey[200],
                fontWeight: "500",
                alignSelf: "start",
                textTransform: "none",
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "none",
                  backgroundColor: theme.palette.grey[300],
                },
              }}
            >
              Sign in with Google
            </Button>
            <Button
              startIcon={<FacebookIcon />}
              variant="contained"
              size="large"
              fullWidth={true}
              sx={{
                fontSize: "14px",
                color: theme.palette.grey[600],
                backgroundColor: theme.palette.grey[200],
                fontWeight: "500",
                alignSelf: "start",
                textTransform: "none",
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "none",
                  backgroundColor: theme.palette.grey[300],
                },
              }}
            >
              Sign in with Facebook
            </Button>
          </Box> */}
          {/* <Box
            sx={{
              position: "relative",
              height: "1px",
              width: "100%",
              background: theme.palette.grey[300],
              marginBlock: "24px",
            }}
          >
            <Typography
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                color: theme.palette.grey[400],
                background: theme.palette.grey[200],
                padding: "8px",
              }}
            >
              Or
            </Typography>
          </Box> */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              width: "100%",
            }}
          >
            {serverResponse.message && (
              <Alert
                variant="filled"
                severity={serverResponse.success ? "success" : "error"}
                onClose={() =>
                  setServerResponse((prev) => ({
                    ...prev,
                    success: true,
                    message: "",
                  }))
                }
              >
                {serverResponse.message}
              </Alert>
            )}
            <FormControl fullWidth error={!isValidEmail.state}>
              <FormLabel
                htmlFor="email"
                required
                sx={{
                  fontWeight: "600",
                  marginBottom: "8px",
                }}
              >
                Email
              </FormLabel>
              <TextField
                error={!isValidEmail.state}
                helperText={isValidEmail.message}
                id="email"
                type="email"
                name="email"
                placeholder="your@email.com"
                autoComplete="email"
                autoFocus
                required
                fullWidth
                variant="outlined"
                value={formData.email}
                onChange={(e) => {
                  if (!e.target.validity.valid) {
                    setIsValidEmail((prev) => ({
                      ...prev,
                      state: e.target.validity.valid,
                      message: "please input the valid email format",
                    }));
                  } else {
                    setIsValidEmail((prev) => ({
                      ...prev,
                      state: e.target.validity.valid,
                      message: "",
                    }));
                  }
                  setFormData({ ...formData, email: e.target.value });
                }}
              />
            </FormControl>
            <FormControl fullWidth>
              <FormLabel
                required
                htmlFor="password"
                sx={{
                  fontWeight: "600",
                  marginBottom: "8px",
                }}
              >
                Password
              </FormLabel>
              <TextField
                id="password"
                type="password"
                name="password"
                placeholder="••••••"
                autoComplete="password"
                autoFocus
                required
                fullWidth
                variant="outlined"
                value={formData.password}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, password: e.target.value }))
                }
              />
            </FormControl>
            {/* <FormControl fullWidth>
              <FormLabel
                required
                htmlFor="role"
                sx={{
                  fontWeight: "600",
                  marginBottom: "8px",
                }}
              >
                User Role
              </FormLabel>
              <Select
                id="role"
                value={formData.role}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, role: e.target.value }))
                }
                displayEmpty
                inputProps={{ "aria-label": "Without label" }}
              >
                {roles.map((val) => (
                  <MenuItem value={val}>{toTitleCase(val)}</MenuItem>
                ))}
              </Select>
            </FormControl> */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    name="keepLogged"
                    value={rememberMe}
                    onChange={(e) => {
                      setRememberMe(e.target.checked);
                      setFormData((prev) => ({
                        ...prev,
                        rememberMe: e.target.checked,
                      }));
                    }}
                  />
                }
                label="Keep me logged in"
              />
              <Button
                variant="text"
                sx={{
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "transparent",
                    color: theme.palette.primary.dark,
                  },
                }}
              >
                Forgot Password
              </Button>
            </Box>
            <Button
              variant="contained"
              size="large"
              fullWidth={true}
              sx={{
                textTransform: "none",
              }}
              onClick={() => handleSubmit()}
            >
              Sign In
            </Button>

            <Typography
              textAlign="center"
              sx={{
                fontSize: "14px",
              }}
            >
              Dont have an account?
              <Link to="/auth/register">
                <Button
                  sx={{
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: theme.palette.primary.dark,
                    },
                  }}
                >
                  Sign Up
                </Button>
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Login;
