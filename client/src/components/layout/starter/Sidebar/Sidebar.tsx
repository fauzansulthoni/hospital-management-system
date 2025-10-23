import * as React from "react";
import {
  styled,
  type Theme,
  type CSSObject,
} from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import { useThemeContext } from "../../../../theme/ThemeContextProvider";
import { useLayoutContext } from "../../../../context/LayoutContext";
import { SwipeableDrawer, useMediaQuery } from "@mui/material";
import {
  MoreHoriz,
} from "@mui/icons-material";
import SidebarMenuItem from "./SidebarMenuItem";
import logoIcon from "/images/logo/logo-icon.svg";
import logo from "/images/logo/logo.svg";
import logoDark from "/images/logo/logo-dark.svg";

export interface SidebarSubMenuItemProps {
  name: string;
  link: string;
}
export interface SidebarMenuItemProps {
  name: string;
  icon: React.ReactNode;
  link?: string;
  subMenu?: SidebarSubMenuItemProps[];
}

const drawerWidth = 290;
// const SidebarListMenuItems = [
//   {
//     name: "Dashboard",
//     icon: <DashboardOutlined />,
//     link: "/admin/dashboard",
//   },
//   {
//     name: "Home",
//     icon: <Home />,
//     link: "/admin/home",
//   },
//   {
//     name: "Doctor",
//     icon: <LocalHospital />,
//     link: "/admin/doctor",
//   },
//   {
//     name: "Patient",
//     icon: <Masks />,
//     link: "/admin/patient",
//   },
//   {
//     name: "Staff",
//     icon: <SupportAgent />,
//     link: "/admin/staff",
//   },
//   {
//     name: "Room",
//     icon: <AirlineSeatIndividualSuite />,
//     link: "/admin/room",
//   },
//   {
//     name: "Medicine",
//     icon: <MedicationLiquid />,
//     link: "/admin/medicine",
//   },
//   {
//     name: "Prescription",
//     icon: <Medication />,
//     link: "/admin/prescription",
//   },
//   {
//     name: "Ambulance",
//     icon: <AirportShuttle />,
//     link: "/admin/ambulance",
//   },
//   {
//     name: "Form",
//     icon: <CarCrash />,
//     subMenu: [
//       {
//         name: "Form Validation",
//         link: "/admin/formvalidation",
//       },
//       {
//         name: "Common Form",
//         link: "/admin/commonform",
//       },
//     ],
//   },
// ];

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create(["width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create(["width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(11)} + 2px)`,
  },
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  variants: [
    {
      props: ({ open }) => open,
      style: {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": openedMixin(theme),
      },
    },
    {
      props: ({ open }) => !open,
      style: {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": closedMixin(theme),
      },
    },
  ],
}));
interface SidebarProps {
  SidebarListMenuItems: SidebarMenuItemProps[];
}

const Sidebar = (props: SidebarProps) => {
  const { SidebarListMenuItems } = props;
  const { theme, mode } = useThemeContext();
  const isDark = mode === "dark";
  const { toggleSidebar, sidebarExpanded } = useLayoutContext();
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));

  const list = () => (
    <Box
      sx={{
        // width: isMdUp && !sidebarExpanded ? "90px" : "290px",
        width: {
          xs: "290px",
          md: "100%",
        },

        paddingInline: "20px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          height: "65px",
          display: "flex",
          alignItems: "center",
          justifyContent: !sidebarExpanded && isMdUp ? "center" : "start",
          paddingBlock: "12px",
        }}
      >
        <img
          style={{ height: "32px" }}
          src={!sidebarExpanded && isMdUp ? logoIcon : isDark ? logoDark : logo}
          alt="logo"
        />
      </Box>
      <List
        sx={{
          display: "flex",
          gap: "4px",
          flexDirection: "column",
        }}
      >
        {!sidebarExpanded && isMdUp ? (
          <IconButton
            style={{
              paddingBlock: "4px",
              marginTop: "4px",
              width: "100%",
              marginBottom: "10px",
            }}
          >
            <MoreHoriz />
          </IconButton>
        ) : (
          <Typography
            variant="h2"
            sx={{
              fontSize: "16px",
              fontWeight: 600,
              color: theme.palette.grey[400],
              paddingBlock: "4px",
              marginTop: "4px",
              marginBottom: "10px",
            }}
          >
            Menu
          </Typography>
        )}
        {SidebarListMenuItems.map((MenuItem, index) => (
          <SidebarMenuItem key={index} {...MenuItem} />
        ))}
      </List>
    </Box>
  );
  return (
    <>
      {isMdUp ? (
        <Drawer variant="permanent" open={sidebarExpanded}>
          {list()}
        </Drawer>
      ) : (
        <SwipeableDrawer
          anchor={"left"}
          open={sidebarExpanded}
          onClose={(event) => toggleSidebar(event as React.MouseEvent)}
          onOpen={(event) => toggleSidebar(event as React.MouseEvent)}
          sx={{
            "& .MuiDrawer-paper": {
              backgroundColor: isDark
                ? "#282839ff"
                : theme.palette.background.paper, // Replace with your desired color
            },
          }}
        >
          {list()}
        </SwipeableDrawer>
      )}
    </>
  );
};

export default Sidebar;
