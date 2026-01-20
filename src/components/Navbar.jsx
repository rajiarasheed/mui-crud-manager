import {
  Grass,
  Height,
  LightModeOutlined,
  Mail,
  PersonOutline,
  SearchOffOutlined,
  SearchOutlined,
} from "@mui/icons-material";
import MenuIcon from "@mui/icons-material/Menu";
import {
  AppBar,
  Avatar,
  Badge,
  IconButton,
  InputBase,
  Menu,
  MenuItem,
  styled,
  Switch,
  Toolbar,
  Typography,
} from "@mui/material";
import React, { useState } from "react";

export const Navbar = () => {
  const StyledToolbar = styled(Toolbar)({
    display: "flex",
    justifyContent: "space-between",
  });
  const Search = styled("div")(({ theme }) => ({
    backgroundColor: "white",
    padding: "4px 10px",
    borderRadius: "10px",
    border: "1px solid #bebdbd",
    // borderRadius:theme.shape.borderRadius,
    width: "50%",
    display: "flex",
    alignItems: "center",
    gap: 10,
  }));
  const Icons = styled("div")(({ theme }) => ({
    display: "none",
    gap: "20px",
    alignItems: "center",
    [theme.breakpoints.up("sm")]: {
      display: "flex",
    },
  }));
  const UserBox = styled("div")(({ theme }) => ({
    display: "flex",
    gap: "20px",
    alignItems: "center",
    [theme.breakpoints.up("sm")]: {
      display: "none",
    },
  }));
  const [open, setOpen] = useState(false);
  return (
    <AppBar>
      <StyledToolbar>
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="open drawer"
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>
        <Typography
          variant="h6"
          noWrap
          component="div"
          sx={{ flexGrow: 1, display: { xs: "none", sm: "block" } }}
        >
          MUI
        </Typography>

        <Icons>
          <Search>
            <SearchOutlined />
            <InputBase placeholder="search..." />
          </Search>

          <Badge badgeContent={4} color="secondary">
            <PersonOutline color="action" />
          </Badge>
          <Badge badgeContent={4} color="secondary">
            <MenuIcon color="action" />
          </Badge>
        </Icons>
        <UserBox onClick={(e) => setOpen(true)}>
          <SearchOutlined></SearchOutlined>

          <Badge badgeContent={4} color="secondary">
            <PersonOutline color="action" />
          </Badge>
          <Badge badgeContent={4} color="secondary">
            <MenuIcon color="action" />
          </Badge>
        </UserBox>
      </StyledToolbar>
      <Menu
        id="demo-positioned-menu"
        aria-labelledby="demo-positioned-button"
        open={open}
        onClose={(e) => setOpen(false)}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <MenuItem>Profile</MenuItem>
        <MenuItem>My account</MenuItem>
        <MenuItem>Logout</MenuItem>
      </Menu>
    </AppBar>
  );
};
