import React from "react";

import { AppBar, Toolbar, Typography } from "@mui/material";

// Components
import MenuButton from "./components/MenuButton";
import UserMenu from "./components/UserMenu";
import { useAppBar } from "./hooks/useAppBar";

interface AppBarProps {
  onDrawerToggle: () => void;
}

const AppBarComponent: React.FC<AppBarProps> = ({ onDrawerToggle }) => {
  const { user, anchorEl, handleMenuOpen, handleMenuClose, handleLogout } =
    useAppBar();

  return (
    <AppBar
      position="fixed"
      sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}
    >
      <Toolbar>
        <MenuButton onDrawerToggle={onDrawerToggle} />

        <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
          PWA Dashboard
        </Typography>

        <UserMenu
          user={user}
          anchorEl={anchorEl}
          onMenuOpen={handleMenuOpen}
          onMenuClose={handleMenuClose}
          onLogout={handleLogout}
        />
      </Toolbar>
    </AppBar>
  );
};

export default AppBarComponent;
