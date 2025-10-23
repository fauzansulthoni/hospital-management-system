import Sidebar from "../starter/Sidebar/Sidebar";
import Topbar from "../starter/Topbar/Topbar";
import Content from "../starter/Content";
import { LayoutContextProvider } from "../../../context/LayoutContext";
import { Box } from "@mui/material";
import { useThemeContext } from "../../../theme/ThemeContextProvider";
import { Badge, Home, NightShelter, ReceiptLong } from "@mui/icons-material";
const SidebarListMenuItems = [
  {
    name: "Dashboard",
    icon: <Home />,
    link: "/patient/dashboard",
  },
  {
    name: "Medical Record",
    icon: <ReceiptLong />,
    link: "/patient/medical-record",
  },
  {
    name: "Recent Ward",
    icon: <NightShelter />,
    link: "/patient/recent-ward",
  },
  {
    name: "Profile",
    icon: <Badge />,
    link: "/patient/patient-detail",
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
