import React from "react";

import { AccountCircle, Logout, Settings } from "@mui/icons-material";
import {
  Box,
  Typography,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
} from "@mui/material";
import { User } from "@pwa-dashboard/shared";

interface UserMenuProps {
  user: User | null;
  anchorEl: HTMLElement | null;
  onMenuOpen: (event: React.MouseEvent<HTMLElement>) => void;
  onMenuClose: () => void;
  onLogout: () => void;
}

const UserMenu: React.FC<UserMenuProps> = ({
  user,
  anchorEl,
  onMenuOpen,
  onMenuClose,
  onLogout,
}) => {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Typography variant="body2" sx={{ display: { xs: "none", sm: "block" } }}>
        {user?.nombre || user?.email}
      </Typography>
      <IconButton
        size="large"
        aria-label="cuenta del usuario"
        aria-controls="menu-appbar"
        aria-haspopup="true"
        onClick={onMenuOpen}
        color="inherit"
      >
        <Avatar sx={{ width: 32, height: 32 }}>
          {user?.nombre?.charAt(0) || user?.email?.charAt(0) || (
            <AccountCircle />
          )}
        </Avatar>
      </IconButton>

      <Menu
        id="menu-appbar"
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        keepMounted
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        open={Boolean(anchorEl)}
        onClose={onMenuClose}
      >
        <MenuItem onClick={onMenuClose}>
          <Settings sx={{ mr: 1 }} />
          Configuración
        </MenuItem>
        <MenuItem onClick={onLogout}>
          <Logout sx={{ mr: 1 }} />
          Cerrar Sesión
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default UserMenu;
