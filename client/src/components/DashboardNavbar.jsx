import * as React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Menu,
  MenuItem,
  IconButton,
} from "@mui/material";
import {
  AddCircleOutline,
  RemoveCircleOutline,
  ArrowDropDown,
} from "@mui/icons-material";

export default function DashboardNavbar() {
  // TEMP: replace later with real user data
  const userFirstName = "Shreyan";

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar
      position="static"
      elevation={1}
      sx={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <Toolbar>
        {/* User Dropdown */}
        <Box sx={{ flexGrow: 1 }}>
          <Button
            color="inherit"
            endIcon={<ArrowDropDown />}
            onClick={handleMenuOpen}
            sx={{
              fontWeight: 700,
              fontSize: "1rem",
              textTransform: "none",
            }}
          >
            {userFirstName}
          </Button>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleMenuClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
          >
            <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
            <MenuItem onClick={handleMenuClose}>Settings</MenuItem>
            <MenuItem onClick={handleMenuClose}>Logout</MenuItem>
          </Menu>
        </Box>

        {/* Actions */}
        <Box>
          <Button
            color="inherit"
            startIcon={<AddCircleOutline />}
            sx={{ mr: 2, fontWeight: 600 }}
          >
            Create Income
          </Button>

          <Button
            color="inherit"
            startIcon={<RemoveCircleOutline />}
            sx={{ fontWeight: 600 }}
          >
            Create Expense
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
