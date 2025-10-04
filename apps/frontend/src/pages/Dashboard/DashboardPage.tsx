import React from "react";

import { Box } from "@mui/material";

import DashboardContent from "./components/DashboardContent";
import DashboardHeader from "./components/DashboardHeader";
import StatsGrid from "./components/StatsGrid";
import { useDashboardPage } from "./hooks/useDashboardPage";

// Components

const DashboardPage: React.FC = () => {
  const {
    user,
    isAdmin,
    clienteStats,
    trabajoStats,
    userStats,
    trabajosHoy,
    trabajosHoyLoading,
  } = useDashboardPage();

  return (
    <Box>
      <DashboardHeader user={user} />

      <StatsGrid
        clienteStats={clienteStats}
        trabajoStats={trabajoStats}
        userStats={userStats}
        isAdmin={isAdmin}
      />

      <DashboardContent
        trabajosHoy={trabajosHoy}
        trabajosHoyLoading={trabajosHoyLoading}
      />
    </Box>
  );
};

export default DashboardPage;
