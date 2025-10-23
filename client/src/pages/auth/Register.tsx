import { ChevronLeft } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormLabel,
  TextField,
  Typography,
} from "@mui/material";
// import { ThemeProvider } from "@mui/material/styles";
// import logo from "/images/logo/logo-dark.svg";
// import goggle from "/images/brand/brand-05.svg";
// import facebook from "/images/brand/brand-02.svg";
import { useThemeContext } from "../../theme/ThemeContextProvider";
import { registerUser, type RegisterPayload } from "../../store/authSlice";
import { useAppDispatch } from "../../store/hooks";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
// const GoogleIcon = () => <img src={goggle} alt="Google" />;
// const FacebookIcon = () => <img src={facebook} alt="Facebook" />;

const initialState = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const Register = () => {
  const { theme } = useThemeContext();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegisterPayload>(initialState);
  const [serverResponse, setServerResponse] = useState({
    success: true,
    message: "",
  });
  const handleSubmit = () => {
    dispatch(registerUser(formData)).then((data) => {
      const { success, message } = data?.payload;
      if (success) {
        navigate("/auth/login", { state: { success, message } });
      } else {
        setServerResponse({ success, message });
      }
    });
  };

  const [height, setHeight] = useState(window.innerHeight);

  useEffect(() => {
    const handleResize = () => setHeight(window.innerHeight);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [isValidEmail, setIsValidEmail] = useState({
    state: true,
    message: "",
  });
  const [isValidPassword, setIsValidPassword] = useState({
    state: true,
    message: "",
  });
  const [isValidConfirmPassword, setIsValidConfirmPassword] = useState({
    state: true,
    message: "",
  });

  const handleEmailValidation = async (data: string) => {
    // check unique email db
    const response = await axios.post(
      `http://localhost:5000/api/auth/register/check-email/${data}`,
      {},
      {
        withCredentials: true,
      }
    );
    if (response.data.success === false) {
      setIsValidEmail((prev) => ({
        ...prev,
        state: false,
        message: response.data.message,
      }));
    } else {
      if (isValidEmail.message === "")
        return setIsValidEmail((prev) => ({
          ...prev,
          email: true,
          message: "",
        }));
    }
  };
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
          justifyContent: height < 900 ? "flex-start" : "center",
          alignItems: "center",
          overflowY: "scroll",
          scrollbarWidth: "none", // Firefox
          "&::-webkit-scrollbar": {
            display: "none", // Chrome, Safari, Edge
          },
        }}
      >
        <Box
          sx={{
            height: "100%",
            minHeight: "900px",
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
            Sign Up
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
            Enter your email and password to sign up!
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
              Sign up with Google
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
              Sign up with Facebook
            </Button>
          </Box>
          <Box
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
          {serverResponse.message && (
            <Alert
              variant="filled"
              color="error"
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
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              width: "100%",
            }}
          >
            <FormControl fullWidth>
              <FormLabel
                htmlFor="name"
                required
                sx={{
                  fontWeight: "600",
                  marginBottom: "8px",
                }}
              >
                Full Name
              </FormLabel>
              <TextField
                id="name"
                type="text"
                name="name"
                placeholder="Enter your name"
                autoComplete="name"
                autoFocus
                required
                fullWidth
                variant="outlined"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
              />
            </FormControl>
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
                type="email"
                error={!isValidEmail.state}
                helperText={isValidEmail.message}
                id="email"
                name="email"
                placeholder="Enter your email"
                autoComplete="email"
                autoFocus
                required
                fullWidth
                variant="outlined"
                value={formData.email}
                onBlur={(e) => handleEmailValidation(e.target.value)}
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
                  setFormData((prev) => ({ ...prev, email: e.target.value }));
                }}
              />
            </FormControl>
            <FormControl fullWidth error={!isValidPassword.state}>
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
                error={!isValidPassword.state}
                helperText={isValidPassword.message}
                id="password"
                type="password"
                name="password"
                placeholder="Enter your password"
                autoComplete="password"
                autoFocus
                required
                fullWidth
                variant="outlined"
                value={formData.password}
                onChange={(e) => {
                  if (e.target.value.length < 6) {
                    setIsValidPassword((prev) => ({
                      ...prev,
                      state: false,
                      message: "Password at least has 6 characters",
                    }));
                  } else {
                    setIsValidPassword((prev) => ({
                      ...prev,
                      state: true,
                      message: "",
                    }));
                  }
                  setFormData((prev) => ({
                    ...prev,
                    password: e.target.value,
                  }));
                }}
              />
            </FormControl>
            <FormControl fullWidth>
              <FormLabel
                required
                error={!isValidConfirmPassword.state}
                htmlFor="confirmPassword"
                sx={{
                  fontWeight: "600",
                  marginBottom: "8px",
                }}
              >
                Confirm Password
              </FormLabel>
              <TextField
                error={!isValidConfirmPassword.state}
                helperText={isValidConfirmPassword.message}
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                autoComplete="confirmPassword"
                autoFocus
                required
                fullWidth
                variant="outlined"
                value={formData.confirmPassword}
                onChange={(e) => {
                  if (e.target.value !== formData.password) {
                    setIsValidConfirmPassword((prev) => ({
                      ...prev,
                      state: false,
                      message: "The password doesnt match!",
                    }));
                  } else {
                    setIsValidConfirmPassword((prev) => ({
                      ...prev,
                      state: true,
                      message: "",
                    }));
                  }
                  setFormData((prev) => ({
                    ...prev,
                    confirmPassword: e.target.value,
                  }));
                }}
              />
            </FormControl>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <FormControlLabel
                sx={{
                  alignItems: "flex-start",
                  "& .MuiFormControlLabel-label": {
                    marginTop: "4px",
                  },
                }}
                control={<Checkbox name="keepLogged" />}
                label={
                  <span
                    style={{
                      fontSize: "14px",
                    }}
                  >
                    By creating an account you agree to the{" "}
                    <a
                      href="/terms"
                      style={{
                        fontSize: "14px",
                        color: "#65686bff",
                        textDecoration: "underline",
                      }}
                    >
                      Terms and Conditions
                    </a>{" "}
                    and our{" "}
                    <a
                      href="/privacy"
                      style={{
                        fontSize: "14px",
                        color: "#1976d2",
                        textDecoration: "underline",
                      }}
                    >
                      Privacy Policy
                    </a>
                    .
                  </span>
                }
              />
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
              Sign Up
            </Button>

            <Typography
              textAlign="center"
              sx={{
                fontSize: "14px",
              }}
            >
              Already have an account?
              <Link to="/auth/login">
                <Button
                  sx={{
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: theme.palette.primary.dark,
                    },
                  }}
                >
                  Sign In
                </Button>
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Register;
