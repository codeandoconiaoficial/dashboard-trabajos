import React from "react";

import { PersonAdd as PersonAddIcon } from "@mui/icons-material";
import { Box, Typography, Button, Paper, Pagination } from "@mui/material";

// Components
import DeleteUsuarioDialog from "./components/DeleteUsuarioDialog";
import EditUserForm from "./components/EditUserForm";
import InviteUserForm from "./components/InviteUserForm";
import UsuariosFilters from "./components/UsuariosFilters";
import UsuariosTable from "./components/UsuariosTable";
import PageLayout from "@/components/PageLayout/PageLayout";

// Hooks
import { useUsuariosPage } from "./hooks/useUsuariosPage";

const UsuariosPage: React.FC = () => {
  const {
    // State
    page,
    searchTerm,
    rolFilter,
    estadoFilter,
    editFormOpen,
    inviteFormOpen,
    editingUsuario,
    deleteDialogOpen,
    usuarioToDelete,

    // Data
    usuarios,
    totalPages,
    isLoading,
    error,

    // Actions
    handleEditUsuario,
    handleDeleteUsuario,
    handleEditFormSubmit,
    handleInviteFormSubmit,
    handleConfirmDelete,
    handlePageChange,
    handleSearchChange,
    handleRolChange,
    handleEstadoChange,
    handleClearFilters,

    // Setters
    setEditFormOpen,
    setInviteFormOpen,
    setEditingUsuario,
    setDeleteDialogOpen,

    // Loading states
    isUpdating,
    isDeleting: _isDeleting,
    isInviting,
  } = useUsuariosPage();

  return (
    <PageLayout breadcrumbs={[{ label: "Usuarios" }]}>
      <Box className="usuarios-page">
        <Typography variant="h4" gutterBottom>
          Gestión de Usuarios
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
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="contained"
              startIcon={<PersonAddIcon />}
              onClick={() => setInviteFormOpen(true)}
            >
              Invitar Usuario
            </Button>
          </Box>

          <UsuariosFilters
            searchTerm={searchTerm}
            rolFilter={rolFilter}
            estadoFilter={estadoFilter}
            onSearchChange={handleSearchChange}
            onRolChange={handleRolChange}
            onEstadoChange={handleEstadoChange}
            onClearFilters={handleClearFilters}
          />
        </Box>

        <UsuariosTable
          usuarios={usuarios}
          isLoading={isLoading}
          error={error as Error | null}
          onEditUsuario={handleEditUsuario}
          onDeleteUsuario={handleDeleteUsuario}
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
      <EditUserForm
        open={editFormOpen}
        onClose={() => {
          setEditFormOpen(false);
          setEditingUsuario(null);
        }}
        onSubmit={handleEditFormSubmit}
        usuario={editingUsuario}
        isLoading={isUpdating}
      />

      <InviteUserForm
        open={inviteFormOpen}
        onClose={() => setInviteFormOpen(false)}
        onSubmit={handleInviteFormSubmit}
        isLoading={isInviting}
      />

      <DeleteUsuarioDialog
        open={deleteDialogOpen}
        usuario={usuarioToDelete}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
      />
      </Box>
    </PageLayout>
  );
};

export default UsuariosPage;
