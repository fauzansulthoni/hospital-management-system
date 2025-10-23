import {
  type PaletteColorOptions,
  type PaletteColor,
} from "@mui/material/styles";
interface ExtendedPaletteColor extends PaletteColor {
  50?: string;
  100?: string;
  200?: string;
  300?: string;
  400?: string;
  500?: string;
  600?: string;
  700?: string;
  800?: string;
  900?: string;
  950?: string;
}

declare module "@mui/material/styles" {
  interface Palette {
    electricViolet: ExtendedPaletteColor;
  }
  interface PaletteOptions {
    electricViolet?: PaletteColorOptions;
  }
}
