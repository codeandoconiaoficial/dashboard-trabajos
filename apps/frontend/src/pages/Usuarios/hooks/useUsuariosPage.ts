import React, { useState } from "react";

import { User, UpdateUserRequest } from "@pwa-dashboard/shared";

import { useUsuarios } from "./useUsuarios";

export const useUsuariosPage = () => {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [rolFilter, setRolFilter] = useState("");
  const [estadoFilter, setEstadoFilter] = useState("");
  const [editFormOpen, setEditFormOpen] = useState(false);
  const [inviteFormOpen, setInviteFormOpen] = useState(false);
  const [editingUsuario, setEditingUsuario] = useState<User | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [usuarioToDelete, setUsuarioToDelete] = useState<User | null>(null);

  const {
    usuarios,
    total,
    totalPages,
    isLoading,
    error,
    updateUser,
    inviteUser,
    isUpdating,
    isInviting,
  } = useUsuarios(page, 10);

  const handleEditUsuario = (usuario: User) => {
    setEditingUsuario(usuario);
    setEditFormOpen(true);
  };

  const handleDeleteUsuario = (usuario: User) => {
    setUsuarioToDelete(usuario);
    setDeleteDialogOpen(true);
  };

  const handleEditFormSubmit = (data: UpdateUserRequest) => {
    if (editingUsuario) {
      updateUser({ id: editingUsuario._id, data });
      setEditFormOpen(false);
      setEditingUsuario(null);
    }
  };

  const handleInviteFormSubmit = (data: { email: string; rol: string }) => {
    inviteUser({ ...data, rol: data.rol as any });
    setInviteFormOpen(false);
  };

  const handleConfirmDelete = () => {
    if (usuarioToDelete) {
      // deleteUsuario(usuarioToDelete._id);
      setDeleteDialogOpen(false);
      setUsuarioToDelete(null);
    }
  };

  const handlePageChange = (
    _event: React.ChangeEvent<unknown>,
    value: number,
  ) => {
    setPage(value);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  const handleRolChange = (value: string) => {
    setRolFilter(value);
    setPage(1);
  };

  const handleEstadoChange = (value: string) => {
    setEstadoFilter(value);
    setPage(1);
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setRolFilter("");
    setEstadoFilter("");
    setPage(1);
  };

  return {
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
    total,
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
    setUsuarioToDelete,

    // Loading states
    isUpdating,
    isDeleting: false,
    isInviting,
  };
};
