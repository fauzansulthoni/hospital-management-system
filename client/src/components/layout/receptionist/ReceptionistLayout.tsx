import Sidebar from "../starter/Sidebar/Sidebar";
import Topbar from "../starter/Topbar/Topbar";
import Content from "../starter/Content";
import { LayoutContextProvider } from "../../../context/LayoutContext";
import { Box } from "@mui/material";
import { useThemeContext } from "../../../theme/ThemeContextProvider";
import { GroupAdd, Home, NightShelter } from "@mui/icons-material";
const SidebarListMenuItems = [
  {
    name: "Dashboard",
    icon: <Home />,
    link: "/receptionist/dashboard",
  },
  {
    name: "Patient",
    icon: <GroupAdd />,
    link: "/receptionist/patient",
  },
  {
    name: "Ward",
    icon: <NightShelter />,
    link: "/receptionist/ward",
  },
];

const ReceptionistLayout = () => {
  const { theme } = useThemeContext();
  return (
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
  );
};

export default ReceptionistLayout;
