import React from "react";

import { Menu as MenuIcon } from "@mui/icons-material";
import { IconButton } from "@mui/material";

interface MenuButtonProps {
  onDrawerToggle: () => void;
}

const MenuButton: React.FC<MenuButtonProps> = ({ onDrawerToggle }) => {
  return (
    <IconButton
      color="inherit"
      aria-label="abrir menú"
      edge="start"
      onClick={onDrawerToggle}
      sx={{ mr: 2, display: { md: "none" } }}
    >
      <MenuIcon />
    </IconButton>
  );
};

export default MenuButton;
