import { Stack, Button } from "@mui/material";
import { Outlet } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import logo from "/images/logo/logo.svg";
const AdminLayout = () => {
  return (
    <>
      {/* TopBar */}
      <Stack
        spacing={{ xs: 1, sm: 2 }}
        direction="row"
        useFlexGap
        sx={{ flexWrap: "wrap" }}
      >
        <Button color="secondary">
          <MenuIcon />
        </Button>
        <img src={logo} alt="app-logo" loading="lazy" />
        <Button>Long content</Button>
      </Stack>
      <Outlet />
    </>
  );
};

export default AdminLayout;
