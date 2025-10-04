import React from "react";

import { People, Work, TrendingUp, PersonAdd } from "@mui/icons-material";
import { Grid } from "@mui/material";
import { ClienteStats, TrabajoStats, UserStats } from "@pwa-dashboard/shared";

import StatsCard from "./StatsCard";

interface StatsGridProps {
  clienteStats: ClienteStats | null;
  trabajoStats: TrabajoStats | null;
  userStats: UserStats | null;
  isAdmin: boolean;
}

const StatsGrid: React.FC<StatsGridProps> = ({
  clienteStats,
  trabajoStats,
  userStats,
  isAdmin,
}) => {
  return (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      <Grid item xs={12} sm={6} md={3}>
        <StatsCard
          title="Total Clientes"
          value={clienteStats?.totalClientes || 0}
          icon={<People fontSize="large" />}
          color="primary.main"
          subtitle={`${clienteStats?.clientesRecientes || 0} recientes`}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard
          title="Total Trabajos"
          value={trabajoStats?.totalTrabajos || 0}
          icon={<Work fontSize="large" />}
          color="secondary.main"
          subtitle={`${trabajoStats?.trabajosEsteMes || 0} este mes`}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <StatsCard
          title="Trabajos Hoy"
          value={trabajoStats?.trabajosHoy || 0}
          icon={<TrendingUp fontSize="large" />}
          color="success.main"
          subtitle="Programados para hoy"
        />
      </Grid>

      {isAdmin && (
        <Grid item xs={12} sm={6} md={3}>
          <StatsCard
            title="Total Usuarios"
            value={userStats?.totalUsers || 0}
            icon={<PersonAdd fontSize="large" />}
            color="info.main"
            subtitle={`${userStats?.activeUsers || 0} activos`}
          />
        </Grid>
      )}
    </Grid>
  );
};

export default StatsGrid;
