import React from "react";

import { Box, Typography } from "@mui/material";
import { User } from "@pwa-dashboard/shared";

interface DashboardHeaderProps {
  user: User | null;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ user }) => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        ¡Bienvenido, {user?.nombre || user?.email}!
      </Typography>

      <Typography variant="body1" color="textSecondary" sx={{ mb: 4 }}>
        Aquí tienes un resumen de tu dashboard.
      </Typography>
    </Box>
  );
};

export default DashboardHeader;
