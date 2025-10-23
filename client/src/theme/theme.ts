import type { PaletteMode } from "@mui/material";
import { grey } from "@mui/material/colors";

const theme = {
  typography: {
    fontFamily: "Outfit, sans-serif",
    fontSize: 14,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "10px", // 👈 your custom value
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: "10px", // 👈 your custom value
        },
      },
    },
  },
};

export const getDesignTokens = (mode: PaletteMode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          // palette values for light mode

          background: {
            default: grey[200],
            paper: grey[50],
          },
          // text: {
          //   primary: "rgba(0, 0, 0, 0.87)",
          //   secondary: "rgba(255, 255, 255, 0.6)",
          //   disabled: "rgba(255, 255, 255, 0.38)",
          //   hint: " #22194D",
          // },
        }
      : {
          // palette values for dark mode
          background: {
            default: grey[900],
            paper: grey[900],
          },
          text: {
            primary: "#fff",
            secondary: "rgba(255, 255, 255, 0.7)",
            disabled: "rgba(255, 255, 255, 0.5)",
            hint: " #22194D",
          },
          divider: grey[800],
        }),
  },
});

export default theme;
