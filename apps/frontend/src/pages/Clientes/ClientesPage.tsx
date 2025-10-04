import React from "react";

import { Add as AddIcon } from "@mui/icons-material";
import { Box, Typography, Button, Paper, Pagination } from "@mui/material";

// Components
import ClienteForm from "./components/ClienteForm";
import ClientesFilters from "./components/ClientesFilters";
import ClientesTable from "./components/ClientesTable";
import DeleteClienteDialog from "./components/DeleteClienteDialog";
import PageLayout from "@/components/PageLayout/PageLayout";

// Hooks
import { useClientesPage } from "./hooks/useClientesPage";

const ClientesPage: React.FC = () => {
  const {
    // State
    page,
    searchTerm,
    formOpen,
    editingCliente,
    deleteDialogOpen,
    clienteToDelete,

    // Data
    clientes,
    totalPages,
    isLoading,
    error,

    // Actions
    handleCreateCliente,
    handleEditCliente,
    handleDeleteCliente,
    handleFormSubmit,
    handleConfirmDelete,
    handlePageChange,
    handleSearchChange,

    // Setters
    setFormOpen,
    setEditingCliente,
    setDeleteDialogOpen,

    // Loading states
    isCreating,
    isUpdating,
  } = useClientesPage();

  return (
    <PageLayout breadcrumbs={[{ label: "Clientes" }]}>
      <Box className="clientes-page">
        <Typography variant="h4" gutterBottom>
          Gestión de Clientes
        </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleCreateCliente}
          >
            Nuevo Cliente
          </Button>

          <ClientesFilters
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
          />
        </Box>

        <ClientesTable
          clientes={clientes}
          isLoading={isLoading}
          error={error as Error | null}
          onEditCliente={handleEditCliente}
          onDeleteCliente={handleDeleteCliente}
        />

        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      </Paper>

      {/* Forms */}
      <ClienteForm
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingCliente(null);
        }}
        onSubmit={handleFormSubmit}
        cliente={editingCliente}
        isLoading={isCreating || isUpdating}
      />

      <DeleteClienteDialog
        open={deleteDialogOpen}
        cliente={clienteToDelete}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
      />
      </Box>
    </PageLayout>
  );
};

export default ClientesPage;
