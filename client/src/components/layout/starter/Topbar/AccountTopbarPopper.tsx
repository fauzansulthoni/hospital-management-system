import {
  AccountCircleOutlined,
  InfoOutlined,
  LogoutOutlined,
  SettingsOutlined,
} from "@mui/icons-material";
import {
  Box,
  Card,
  ClickAwayListener,
  Divider,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Popper,
  Typography,
} from "@mui/material";
import { useThemeContext } from "../../../../theme/ThemeContextProvider";
import { logoutUser } from "../../../../store/authSlice";
import { useAppDispatch, useAppSelector } from "../../../../store/hooks";
import { Link } from "react-router-dom";

const AccountMenuItems = [
  {
    name: "Edit Profile",
    icon: <AccountCircleOutlined />,
    link: "/profile",
  },
  {
    name: "Account Settings",
    icon: <SettingsOutlined />,
    link: "/user/edit",
  },
  {
    name: "Support",
    icon: <InfoOutlined />,
    link: "/user/edit",
  },
];

const AccountTopbarPopper = ({
  open,
  anchorEl,
  handleClose,
}: {
  open: boolean;
  anchorEl: null | HTMLElement;
  handleClose: () => void;
}) => {
  const { user } = useAppSelector((state) => state.auth);
  const { theme } = useThemeContext();
  const dispatch = useAppDispatch();
  return (
    <Popper
      open={open}
      anchorEl={anchorEl}
      placement="bottom-end"
      modifiers={[
        {
          name: "offset",
          options: {
            offset: [10, 10], // [horizontal, vertical] → 10px margin from top
          },
        },
        {
          name: "zIndex",
          enabled: true,
          phase: "write",
          fn: ({ state }) => {
            state.styles.popper.zIndex = "1300"; // Higher than MUI TableHead
          },
        },
      ]}
    >
      <ClickAwayListener
        mouseEvent="onMouseUp"
        touchEvent="onTouchEnd"
        onClickAway={(event) => {
          if (anchorEl && anchorEl.contains(event.target as Node)) return;
          handleClose();
        }}
      >
        <Card
          sx={{
            position: "absolute",
            right: "20px",
            top: "100%",
            padding: "12px",
            borderRadius: "20px",
            minWidth: "250px",
          }}
        >
          <Box>
            <ListItemText
              primary={user !== null && user.name}
              secondary={user !== null && user.email}
              sx={{
                marginBottom: "10px",
              }}
            ></ListItemText>

            {AccountMenuItems.map((AccountMenuItem) => (
              <ListItemText key={AccountMenuItem.name}>
                <Link
                  to={`/${user?.role}${AccountMenuItem.link}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <ListItemButton
                    color="primary"
                    sx={{
                      borderRadius: "10px",
                      "&:hover": {
                        backgroundColor: (theme) => theme.palette.primary.main,
                        color: "#fff", // optional for contrast
                        "& .MuiListItemIcon-root": {
                          color: "#fff", // icon color on hover
                        },
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: "0",
                        marginRight: "10px",
                        color: theme.palette.text.primary,
                      }}
                    >
                      {AccountMenuItem.icon}
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography
                          sx={{
                            fontWeight: "500",
                          }}
                        >
                          {AccountMenuItem.name}
                        </Typography>
                      }
                    ></ListItemText>
                  </ListItemButton>
                </Link>
              </ListItemText>
            ))}

            <Divider />
            <ListItemText>
              <ListItemButton
                sx={{
                  borderRadius: "10px",
                  "&:hover": {
                    backgroundColor: (theme) => theme.palette.warning.main,
                    color: "#fff", // optional for contrast
                    "& .MuiListItemIcon-root": {
                      color: "#fff", // icon color on hover
                    },
                  },
                }}
                onClick={() => dispatch(logoutUser())}
              >
                <ListItemIcon
                  sx={{
                    minWidth: "0",
                    marginRight: "10px",
                  }}
                >
                  <LogoutOutlined
                    sx={{
                      transform: "scaleX(-1)",
                      color: theme.palette.text.primary,
                    }}
                  />
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography
                      sx={{
                        fontWeight: "500",
                      }}
                    >
                      Log Out
                    </Typography>
                  }
                ></ListItemText>
              </ListItemButton>
            </ListItemText>
          </Box>
        </Card>
      </ClickAwayListener>
    </Popper>
  );
};

export default AccountTopbarPopper;
