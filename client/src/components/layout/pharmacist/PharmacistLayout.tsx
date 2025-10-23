import Sidebar from "../starter/Sidebar/Sidebar";
import Topbar from "../starter/Topbar/Topbar";
import Content from "../starter/Content";
import { LayoutContextProvider } from "../../../context/LayoutContext";
import { Box } from "@mui/material";
import { useThemeContext } from "../../../theme/ThemeContextProvider";
import { Home, MedicationLiquid } from "@mui/icons-material";
const SidebarListMenuItems = [
  {
    name: "Dashboard",
    icon: <Home />,
    link: "/pharmacist/dashboard",
  },
  {
    name: "Medicine",
    icon: <MedicationLiquid />,
    link: "/pharmacist/medicine",
  },
];

const PharmachistLayout = () => {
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

export default PharmachistLayout;
