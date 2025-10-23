import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Breadcrumbs } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "@mui/icons-material";
import { useThemeContext } from "../../../../theme/ThemeContextProvider";
import type { ReactNode } from "react";
const PageHeader = ({ children }: { children: ReactNode }) => {
  const { theme } = useThemeContext();
  const location = useLocation();
  const currentPath = location.pathname.split("/");
  const pathnames = currentPath.filter(Boolean);
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
      }}
    >
      <Typography variant="h6">{children}</Typography>
      <Breadcrumbs
        separator={<ChevronRight sx={{ color: theme.palette.primary.light }} />}
        maxItems={2}
        aria-label="breadcrumb"
      >
        {pathnames.map((item, index) => {
          const to = `/${pathnames.slice(0, index + 1).join("/")}`;
          const isLast = index === pathnames.length - 1;
          return isLast ? (
            <Typography sx={{ color: theme.palette.primary.main }}>
              {item}
            </Typography>
          ) : (
            <Link style={{ color: theme.palette.primary.light }} to={to}>
              {item}
            </Link>
          );
        })}
      </Breadcrumbs>
    </Box>
  );
};

export default PageHeader;
