import {
  Box,
  Typography,
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { useThemeContext } from "../../theme/ThemeContextProvider";
// import goggle from "/images/brand/brand-05.svg";
// import facebook from "/images/brand/brand-02.svg";
import logo from "/images/logo/logo-dark.svg";
import { Outlet } from "react-router-dom";

// const GoogleIcon = () => <img src={goggle} alt="Google" />;
// const FacebookIcon = () => <img src={facebook} alt="Facebook" />;

const AuthLayout = () => {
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
              overflowY: "hidden",
              // minWidth: theme.breakpoints.values.sm,
            }}
          >
            <Box
              sx={{
                maxWidth: theme.breakpoints.values.sm,
                marginInline: "auto",
              }}
            >
              {/* Content Start Here */}
              <Outlet />
              {/* Content End Here */}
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

export default AuthLayout;
