import React, { useState } from "react";

import {
  Cliente,
  CreateClienteRequest,
  UpdateClienteRequest,
} from "@pwa-dashboard/shared";

import { useClientes } from "./useClientes";

export const useClientesPage = () => {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingCliente, setEditingCliente] = useState<Cliente | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [clienteToDelete, setClienteToDelete] = useState<Cliente | null>(null);

  const {
    clientes,
    total,
    totalPages,
    isLoading,
    error,
    createCliente,
    updateCliente,
    deleteCliente,
    isCreating,
    isUpdating,
    isDeleting,
  } = useClientes(page, 10);

  const handleCreateCliente = () => {
    setEditingCliente(null);
    setFormOpen(true);
  };

  const handleEditCliente = (cliente: Cliente) => {
    setEditingCliente(cliente);
    setFormOpen(true);
  };

  const handleDeleteCliente = (cliente: Cliente) => {
    setClienteToDelete(cliente);
    setDeleteDialogOpen(true);
  };

  const handleFormSubmit = (
    data: CreateClienteRequest | UpdateClienteRequest,
  ) => {
    if (editingCliente) {
      updateCliente({ id: editingCliente._id, data: data as UpdateClienteRequest });
    } else {
      createCliente(data as CreateClienteRequest);
    }
    setFormOpen(false);
    setEditingCliente(null);
  };

  const handleConfirmDelete = () => {
    if (clienteToDelete) {
      deleteCliente(clienteToDelete._id);
      setDeleteDialogOpen(false);
      setClienteToDelete(null);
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

  return {
    // State
    page,
    searchTerm,
    formOpen,
    editingCliente,
    deleteDialogOpen,
    clienteToDelete,

    // Data
    clientes,
    total,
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
    setClienteToDelete,

    // Loading states
    isCreating,
    isUpdating,
    isDeleting,
  };
};
