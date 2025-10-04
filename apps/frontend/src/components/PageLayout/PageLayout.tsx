import React from "react";
import { Box } from "@mui/material";
import Breadcrumbs, { BreadcrumbItem } from "../Breadcrumbs/Breadcrumbs";

interface PageLayoutProps {
  children: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  showHome?: boolean;
  showRefresh?: boolean;
  onRefresh?: () => void;
}

const PageLayout: React.FC<PageLayoutProps> = ({ 
  children, 
  breadcrumbs = [],
  showHome = true,
  showRefresh = true,
  onRefresh
}) => {
  return (
    <Box>
      <Breadcrumbs 
        items={breadcrumbs} 
        showHome={showHome}
        showRefresh={showRefresh}
        onRefresh={onRefresh}
      />
      {children}
    </Box>
  );
};

export default PageLayout;
