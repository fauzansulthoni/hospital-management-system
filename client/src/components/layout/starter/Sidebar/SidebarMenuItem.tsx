import {
  Box,
  Collapse,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useLayoutContext } from "../../../../context/LayoutContext";
import { useThemeContext } from "../../../../theme/ThemeContextProvider";
import { Link, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import type { To } from "react-router-dom";
import type { SidebarSubmenuItemProps } from "./SidebarSubmenuItem";
import SidebarSubmenuItem from "./SidebarSubmenuItem";
import { ExpandLess, ExpandMore } from "@mui/icons-material";

export interface SidebarMenuItemProps {
  name: string;
  icon: ReactNode;
  link?: To;
  subMenu?: SidebarSubmenuItemProps[];
}

const SidebarMenuItem = (props: SidebarMenuItemProps) => {
  const { name, icon, link, subMenu } = props;
  const { submenuExpanded, sidebarExpanded, toggleSidebar, toggleSubmenu } =
    useLayoutContext();
  const { theme, mode } = useThemeContext();
  const isDark = mode === "dark";
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
  const location = useLocation();
  const currentPath = location.pathname;

  const MenuItem = (
    <>
      <ListItemButton
        onClick={() => subMenu?.length && toggleSubmenu("form")}
        selected={
          currentPath === link ||
          subMenu?.some((item) => item.link === currentPath)
        }
        sx={{
          width: isMdUp && !sidebarExpanded ? "24px" : "100%",
          borderRadius: "10px",
          display: "flex",
          justifyContent: isMdUp ? "center" : "space-between",
          paddingInline: "12px",
          paddingBlock: "8px",
          gap: "10px",
        }}
      >
        <ListItemIcon
          sx={{
            width: "24px",
            minWidth: "0",
            color: theme.palette.primary.main,
          }}
        >
          {icon}
        </ListItemIcon>
        {isMdUp && sidebarExpanded ? (
          <ListItemText
            primary={
              <Typography
                sx={{
                  color: isDark
                    ? theme.palette.text.primary
                    : theme.palette.primary.dark,
                  fontWeight: 500,
                }}
              >
                {name}
              </Typography>
            }
          />
        ) : (
          !isMdUp &&
          sidebarExpanded && (
            <ListItemText
              primary={
                <Typography
                  sx={{
                    color: isDark
                      ? theme.palette.text.primary
                      : theme.palette.primary.dark,
                    fontWeight: 500,
                  }}
                >
                  {name}
                </Typography>
              }
            />
          )
        )}
        {subMenu?.length && sidebarExpanded ? (
          submenuExpanded.form.state ? (
            <ExpandLess />
          ) : (
            <ExpandMore />
          )
        ) : (
          ""
        )}
      </ListItemButton>
    </>
  );
  return (
    <>
      <ListItem disablePadding>
        {sidebarExpanded ? (
          link ? (
            <Link
              to={link}
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                textDecoration: "none",
              }}
            >
              {MenuItem}
            </Link>
          ) : (
            <Box
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              {MenuItem}
            </Box>
          )
        ) : (
          <Box
            onClick={(event) => {
              toggleSidebar(event);
            }}
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            {MenuItem}
          </Box>
        )}
      </ListItem>
      {subMenu?.length && sidebarExpanded && (
        <Collapse in={submenuExpanded.form.state} timeout="auto" unmountOnExit>
          <List
            sx={{
              paddingLeft: "36px",
              paddingBlock: "0",
              borderRadius: "10px",
              display: "flex",
              gap: "4px",
              flexDirection: "column",
            }}
          >
            {subMenu?.map((item, index) => (
              <SidebarSubmenuItem key={index} {...item} />
            ))}
          </List>
        </Collapse>
      )}
    </>
  );
};

export default SidebarMenuItem;
