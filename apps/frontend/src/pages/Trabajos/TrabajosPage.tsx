import React from "react";

import { Add as AddIcon } from "@mui/icons-material";
import {
  Box,
  Typography,
  Button,
  Paper,
  Pagination,
  useTheme,
  useMediaQuery,
  Stack,
} from "@mui/material";

// Components
import DeleteTrabajoDialog from "./components/DeleteTrabajoDialog";
import QuickClienteForm from "./components/QuickClienteForm";
import TrabajoForm from "./components/TrabajoForm";
import TrabajosFilters from "./components/TrabajosFilters";
import TrabajosTable from "./components/TrabajosTable";
import PageLayout from "@/components/PageLayout/PageLayout";

// Hooks
import { useTrabajosPage } from "./hooks/useTrabajosPage";

const TrabajosPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const {
    // State
    page,
    searchTerm,
    fechaDesde,
    fechaHasta,
    formOpen,
    editingTrabajo,
    deleteDialogOpen,
    trabajoToDelete,
    quickClienteFormOpen,

    // Data
    trabajos,
    totalPages,
    isLoading,
    error,
    clientes,

    // Actions
    handleCreateTrabajo,
    handleEditTrabajo,
    handleDeleteTrabajo,
    handleFormSubmit,
    handleQuickCreateCliente,
    handleQuickClienteSubmit,
    handleConfirmDelete,
    handlePageChange,
    handleSearchChange,
    handleClearFilters,

    // Setters
    setFormOpen,
    setEditingTrabajo,
    setDeleteDialogOpen,
    setQuickClienteFormOpen,
    setFechaDesde,
    setFechaHasta,

    // Loading states
    isCreating,
    isUpdating,
    isCreatingCliente,
  } = useTrabajosPage();

  return (
    <PageLayout breadcrumbs={[{ label: "Trabajos" }]}>
      <Box className="trabajos-page" sx={{ p: { xs: 1, sm: 2, md: 3 } }}>
        <Typography variant={isMobile ? "h5" : "h4"} gutterBottom sx={{ mb: 3 }}>
          Gestión de Trabajos
        </Typography>

      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 3 }}>
        {/* Layout responsive para el header */}
        {isMobile ? (
          <Stack spacing={2} sx={{ mb: 2 }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleCreateTrabajo}
              fullWidth
              size="large"
            >
              Nuevo Trabajo
            </Button>

            <TrabajosFilters
              searchTerm={searchTerm}
              fechaDesde={fechaDesde}
              fechaHasta={fechaHasta}
              onSearchChange={handleSearchChange}
              onFechaDesdeChange={setFechaDesde}
              onFechaHastaChange={setFechaHasta}
              onClearFilters={handleClearFilters}
            />
          </Stack>
        ) : (
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              mb: 2,
              gap: 2,
            }}
          >
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleCreateTrabajo}
              sx={{ minWidth: "auto" }}
            >
              Nuevo Trabajo
            </Button>

            <TrabajosFilters
              searchTerm={searchTerm}
              fechaDesde={fechaDesde}
              fechaHasta={fechaHasta}
              onSearchChange={handleSearchChange}
              onFechaDesdeChange={setFechaDesde}
              onFechaHastaChange={setFechaHasta}
              onClearFilters={handleClearFilters}
            />
          </Box>
        )}

        <TrabajosTable
          trabajos={trabajos}
          isLoading={isLoading}
          error={error as Error | null}
          onEditTrabajo={handleEditTrabajo}
          onDeleteTrabajo={handleDeleteTrabajo}
        />

        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            size={isMobile ? "small" : "medium"}
            showFirstButton={!isMobile}
            showLastButton={!isMobile}
          />
        </Box>
      </Paper>

      {/* Forms */}
      <TrabajoForm
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingTrabajo(null);
        }}
        onSubmit={handleFormSubmit}
        trabajo={editingTrabajo}
        clientes={clientes}
        isLoading={isCreating || isUpdating}
        onQuickCreateCliente={handleQuickCreateCliente}
      />

      <QuickClienteForm
        open={quickClienteFormOpen}
        onClose={() => setQuickClienteFormOpen(false)}
        onSubmit={handleQuickClienteSubmit}
        isLoading={isCreatingCliente}
      />

      <DeleteTrabajoDialog
        open={deleteDialogOpen}
        trabajo={trabajoToDelete}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
      />
      </Box>
    </PageLayout>
  );
};

export default TrabajosPage;
