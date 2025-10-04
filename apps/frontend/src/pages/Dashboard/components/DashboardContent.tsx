import React from "react";

import { Grid } from "@mui/material";
import { Trabajo } from "@pwa-dashboard/shared";

import TrabajosHoyList from "./TrabajosHoyList";

interface DashboardContentProps {
  trabajosHoy: Trabajo[];
  trabajosHoyLoading: boolean;
}

const DashboardContent: React.FC<DashboardContentProps> = ({
  trabajosHoy,
  trabajosHoyLoading,
}) => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={8}>
        <TrabajosHoyList
          trabajos={trabajosHoy}
          isLoading={trabajosHoyLoading}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        {/* Aquí se pueden agregar más widgets en el futuro */}
      </Grid>
    </Grid>
  );
};

export default DashboardContent;
