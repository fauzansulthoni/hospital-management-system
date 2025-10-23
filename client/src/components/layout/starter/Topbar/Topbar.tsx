import {
  MoreHoriz,
  Menu as MenuIcon,
  NotificationsNoneOutlined,
  BedtimeOutlined,
  ExpandMore,
  ExpandLess,
} from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Container,
  IconButton,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";
import logo from "/images/logo/logo.svg";
import logoDark from "/images/logo/logo-dark.svg";
import userPhoto from "/images/user/owner.jpg";
import { useThemeContext } from "../../../../theme/ThemeContextProvider";
import { useLayoutContext } from "../../../../context/LayoutContext";
import { useState } from "react";
import TopbarSearch from "./TopbarSearch";
import AccountTopbarPopper from "./AccountTopbarPopper";
import type { AppBarProps as MuiAppBarProps } from "@mui/material/AppBar";
import { styled } from "@mui/material/styles";
import MuiAppBar from "@mui/material/AppBar";
import { useAppSelector } from "../../../../store/hooks";

const drawerWidth = "290";
interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
  isMdUp?: boolean;
}

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open" && prop !== "isMdUp",
})<AppBarProps>(({ theme, open, isMdUp }) => {
  if (open && isMdUp) {
    return {
      marginLeft: drawerWidth,
      width: `calc(100% - ${drawerWidth}px)`,
      transition: theme.transitions.create(["width", "margin"], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
      }),
    };
  }

  if (!open && isMdUp) {
    return {
      marginLeft: drawerWidth,
      width: `calc(100% - (${theme.spacing(11)} + 2px))`,
      transition: theme.transitions.create(["width", "margin"], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
      }),
    };
  }

  if (!open && !isMdUp) {
    return {
      zIndex: theme.zIndex.drawer + 1,
      width: `100%`,
      transition: theme.transitions.create(["width", "margin"], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
      }),
    };
  }

  return {}; // fallback style
});

const Topbar = () => {
  const { mode, theme, toggleColorMode } = useThemeContext();
  const isDark = mode === "dark";
  const {
    toggleSidebar,
    sidebarExpanded,
    collapseTopbar,
    toggleCollapseTopbar,
  } = useLayoutContext();

  const [anchorElAccountPopper, setAnchorElAccountPopper] =
    useState<null | HTMLElement>(null);
  const openAccountPopper = Boolean(anchorElAccountPopper);

  const togglePopperAccountPopper = (event: React.MouseEvent<HTMLElement>) => {
    if (anchorElAccountPopper) {
      setAnchorElAccountPopper(null); // Close
    } else {
      setAnchorElAccountPopper(event.currentTarget); // Open
    }
  };

  const handleCloseAccountPopper = () => {
    setAnchorElAccountPopper(null);
  };
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
  const user = useAppSelector((state) => state.auth.user);

  return (
    <AppBar
      sx={{
        backgroundColor: theme.palette.background.paper,
        boxShadow: "none",
        backgroundImage: "none",
        borderBottom: "1px solid",
        borderColor: theme.palette.divider,
      }}
      isMdUp={isMdUp}
      open={sidebarExpanded}
      position="fixed"
    >
      <Container
        sx={{
          minWidth: "100%",
          height: "76px",
          padding: {
            xs: "0",
          },
        }}
      >
        <Toolbar
          disableGutters
          sx={{
            display: "flex",
            flexWrap: {
              xs: "wrap",
              sm: "nowrap",
            },
            justifyContent: "space-between",
            alignItems: "center",
            height: "100%",
          }}
        >
          {/* Left Side Start */}
          <Box
            sx={{
              display: "flex",
              width: "100%",
              height: "100%",
              padding: {
                xs: "12px",
              },
              justifyContent: {
                xs: "space-between",
                sm: "start",
              },
              alignItems: "center",
              gap: "10px",
            }}
          >
            <IconButton
              color="primary"
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
              }}
              onClick={(event) => {
                toggleSidebar(event);
              }}
            >
              <MenuIcon />
            </IconButton>
            <TopbarSearch />
            <Box
              sx={{
                display: {
                  xs: "flex",
                  sm: "none",
                },
              }}
            >
              <img
                style={{
                  width: "154px",
                }}
                src={isDark ? logoDark : logo}
                alt="logo"
              />
            </Box>
            <IconButton
              sx={{
                display: {
                  xs: "flex",
                  sm: "none",
                },
              }}
              onClick={() => toggleCollapseTopbar(!collapseTopbar)}
              size="large"
              color="primary"
            >
              <MoreHoriz />
            </IconButton>
          </Box>
          {/* Left Side End */}
          {/* Right Side Start */}
          <Box
            sx={{
              position: "relative",
              height: "76px",
              width: "100%",
              padding: {
                xs: "12px",
              },
              display: {
                xs: collapseTopbar ? "flex" : "none",
                sm: "flex",
              },
              selfAlign: "start",
              justifyContent: {
                xs: "space-between",
                sm: "end",
              },
              gap: "16px",
              alignItems: "center",
              borderColor: "divider",
              border: {
                xs: `1px solid`,
                sm: `none`,
              },
              boxShadow: {
                xs: 20,
                sm: "none",
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                gap: "10px",
              }}
            >
              <IconButton
                size="large"
                color="primary"
                onClick={() => {
                  toggleColorMode();
                }}
              >
                <BedtimeOutlined />
              </IconButton>
              <IconButton
                size="large"
                color="primary"
                onClick={() => alert("This feature is on progress")}
              >
                <NotificationsNoneOutlined />
              </IconButton>
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Button
                disableRipple
                disableElevation
                sx={{
                  "&:hover": {
                    bgcolor: "transparent",
                    boxShadow: "none",
                    textDecoration: "none",
                    border: "none",
                  },
                  color: theme.palette.grey[800],
                }}
                onPointerDown={togglePopperAccountPopper}
                startIcon={
                  <Avatar
                    alt="user img"
                    src={
                      user !== null && typeof user.photo !== undefined
                        ? `http://localhost:5000/uploads/${user.photo}`
                        : userPhoto
                    }
                  />
                }
                endIcon={openAccountPopper ? <ExpandLess /> : <ExpandMore />}
              >
                <Typography
                  color="text.primary"
                  sx={{
                    textTransform: "none",
                    fontWeight: "500",
                  }}
                >
                  {user !== null && user.name}
                </Typography>
              </Button>
            </Box>
            <AccountTopbarPopper
              open={openAccountPopper}
              anchorEl={anchorElAccountPopper}
              handleClose={handleCloseAccountPopper}
            />
          </Box>
          {/* Right Side end */}
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Topbar;
