import React, { useState } from "react";

import { useAuth } from "@/hooks/useAuth";

export const useAppBar = () => {
  const { user, logout } = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleMenuClose();
  };

  return {
    user,
    anchorEl,
    handleMenuOpen,
    handleMenuClose,
    handleLogout,
  };
};
