import React from "react";

import { Paper, Typography } from "@mui/material";

interface DebugDataDisplayProps {
  title: string;
  data: unknown;
}

const DebugDataDisplay: React.FC<DebugDataDisplayProps> = ({ title, data }) => {
  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Typography variant="h6" gutterBottom>
        {title}
      </Typography>
      <pre style={{ fontSize: "0.8rem", overflow: "auto" }}>
        {JSON.stringify(data, null, 2)}
      </pre>
    </Paper>
  );
};

export default DebugDataDisplay;
