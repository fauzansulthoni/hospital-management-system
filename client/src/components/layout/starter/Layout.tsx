import Sidebar from "./Sidebar/Sidebar";
import Topbar from "./Topbar/Topbar";
import Content from "./Content";
import { LayoutContextProvider } from "../../../context/LayoutContext";
import { Box } from "@mui/material";
import { useThemeContext } from "../../../theme/ThemeContextProvider";
import {
  AccountBalance,
  AssignmentInd,
  Group,
  Home,
  MedicalInformation,
} from "@mui/icons-material";

const SidebarListMenuItems = [
  {
    name: "Dashboard",
    icon: <Home />,
    link: "/admin/dashboard",
  },
  {
    name: "Staff",
    icon: <AssignmentInd />,
    link: "/admin/staff",
  },
  {
    name: "Doctor",
    icon: <MedicalInformation />,
    link: "/admin/doctor",
  },
  {
    name: "Department",
    icon: <AccountBalance />,
    link: "/admin/department",
  },
  {
    name: "User Activation",
    icon: <Group />,
    link: "/admin/user-activation",
  },
];

const Layout = () => {
  const { theme } = useThemeContext();

  return (
    <>
      <LayoutContextProvider>
        <Box
          sx={{
            display: "flex",
            backgroundColor: theme.palette.background.default,
          }}
        >
          <Topbar />
          <Sidebar SidebarListMenuItems={SidebarListMenuItems} />
          <Content />
        </Box>
      </LayoutContextProvider>
    </>
  );
};

export default Layout;
