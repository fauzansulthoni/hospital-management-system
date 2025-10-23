import { ChevronLeft } from "@mui/icons-material";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormLabel,
  TextField,
  Typography,
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { useThemeContext } from "../../theme/ThemeContextProvider";
import goggle from "/images/brand/brand-05.svg";
import facebook from "/images/brand/brand-02.svg";
import logo from "/images/logo/logo-dark.svg";
const GoogleIcon = () => <img src={goggle} alt="Google" />;
const FacebookIcon = () => <img src={facebook} alt="Facebook" />;

const Register = () => {
  const { theme } = useThemeContext();
  return (
    <div>
      <ThemeProvider theme={theme}>
        <Box
          sx={{
            height: "100dvh",
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: {
                xs: "100%",
                sm: "100%",
                md: "50%",
              },
              // minWidth: theme.breakpoints.values.sm,
            }}
          >
            <Box
              sx={{
                maxWidth: theme.breakpoints.values.sm,
                marginInline: "auto",
              }}
            >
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
                  <Box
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
                        background: "white",
                        padding: "8px",
                      }}
                    >
                      Or
                    </Typography>
                  </Box>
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
                        Email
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
                      />
                    </FormControl>
                    <FormControl fullWidth>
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
                        id="email"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        autoComplete="email"
                        autoFocus
                        required
                        fullWidth
                        variant="outlined"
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
                        placeholder="Enter your password"
                        autoComplete="password"
                        autoFocus
                        required
                        fullWidth
                        variant="outlined"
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
                    >
                      Sign In
                    </Button>

                    <Typography
                      textAlign="center"
                      sx={{
                        fontSize: "14px",
                      }}
                    >
                      Already have an account?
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
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
          <Box
            sx={{
              display: {
                xs: "none",
                sm: "none",
                md: "flex",
              },
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              width: "50%",
              height: "100%",
              backgroundColor: "#161950",
            }}
          >
            <img style={{ maxWidth: "320px" }} src={logo} alt="Facebook" />
            <Typography
              textAlign="center"
              sx={{
                maxWidth: "320px",
                color: theme.palette.grey[600],
              }}
            >
              Free and Open-Source Tailwind CSS Admin Dashboard Template
            </Typography>
          </Box>
        </Box>
      </ThemeProvider>
    </div>
  );
};

export default Register;
