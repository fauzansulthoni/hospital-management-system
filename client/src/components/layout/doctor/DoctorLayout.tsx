import Sidebar from "../starter/Sidebar/Sidebar";
import Topbar from "../starter/Topbar/Topbar";
import Content from "../starter/Content";
import { LayoutContextProvider } from "../../../context/LayoutContext";
import { Box } from "@mui/material";
import { useThemeContext } from "../../../theme/ThemeContextProvider";
import {
  Home,
  MedicalInformation,
  WorkHistory,
} from "@mui/icons-material";
const SidebarListMenuItems = [
  {
    name: "Dashboard",
    icon: <Home />,
    link: "/doctor/dashboard",
  },
  {
    name: "Current Task",
    icon: <MedicalInformation />,
    link: "/doctor/current-task",
  },
  {
    name: "Recent Task",
    icon: <WorkHistory />,
    link: "/doctor/recent-task",
  },
];

const DoctorLayout = () => {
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

export default DoctorLayout;
