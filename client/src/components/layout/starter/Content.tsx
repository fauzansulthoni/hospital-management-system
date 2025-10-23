import { Box, useMediaQuery } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useLayoutContext } from "../../../context/LayoutContext";
import { useEffect } from "react";
import { useThemeContext } from "../../../theme/ThemeContextProvider";

const Content = () => {
  const { sidebarExpanded, collapseTopbar, toggleCollapseTopbar } =
    useLayoutContext();
  const { theme } = useThemeContext();
  const isSmUp = useMediaQuery(theme.breakpoints.up("sm"));
  useEffect(() => {
    if (isSmUp && collapseTopbar === true) {
      toggleCollapseTopbar(false);
    }
  }, [isSmUp]);
  return (
    <Box
      sx={{
        marginTop: collapseTopbar ? "156px" : "80px",
        padding: "10px 24px",
        width: !isSmUp && sidebarExpanded ? "calc(100% - 290px)" : "100%",
      }}
    >
      <Outlet />
    </Box>
  );
};

export default Content;
