import {
  ListItemButton,
  ListItemText,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useLayoutContext } from "../../../../context/LayoutContext";
import { useThemeContext } from "../../../../theme/ThemeContextProvider";
import { Link, useLocation } from "react-router-dom";

export interface SidebarSubmenuItemProps {
  name: string;
  link: string;
}

const SidebarSubmenuItem = ({ name, link }: SidebarSubmenuItemProps) => {
  const { toggleSidebar } = useLayoutContext();
  const { theme, mode } = useThemeContext();
  const isDark = mode === "dark";
  const location = useLocation();
  const currentPath = location.pathname;
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <Link
      style={{
        textDecoration: "none",
        color: isDark ? theme.palette.text.primary : theme.palette.primary.main,
      }}
      to={link}
    >
      <ListItemButton
        selected={currentPath === link}
        sx={{
          borderRadius: "10px",
        }}
        onClick={(event) => !isMdUp && toggleSidebar(event)}
      >
        <ListItemText
          primary={<Typography sx={{ fontWeight: 500 }}>{name}</Typography>}
        />
      </ListItemButton>
    </Link>
  );
};

export default SidebarSubmenuItem;
