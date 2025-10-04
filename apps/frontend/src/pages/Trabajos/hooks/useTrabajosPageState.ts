import { useState } from "react";
import { Dayjs } from "dayjs";
import {
  Trabajo,
  CreateTrabajoRequest,
  UpdateTrabajoRequest,
  CreateClienteRequest,
} from "@pwa-dashboard/shared";

interface UseTrabajosPageStateProps {
  createTrabajo: (data: CreateTrabajoRequest) => void;
  updateTrabajo: (data: { id: string; data: UpdateTrabajoRequest }) => void;
  deleteTrabajo: (id: string) => void;
  createCliente: (data: CreateClienteRequest) => void;
}

export const useTrabajosPageState = ({
  createTrabajo,
  updateTrabajo,
  deleteTrabajo,
  createCliente,
}: UseTrabajosPageStateProps) => {
  // Estado de la página
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [fechaDesde, setFechaDesde] = useState<Dayjs | null>(null);
  const [fechaHasta, setFechaHasta] = useState<Dayjs | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingTrabajo, setEditingTrabajo] = useState<Trabajo | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [trabajoToDelete, setTrabajoToDelete] = useState<Trabajo | null>(null);
  const [quickClienteFormOpen, setQuickClienteFormOpen] = useState(false);

  // Acciones
  const handleCreateTrabajo = () => {
    setEditingTrabajo(null);
    setFormOpen(true);
  };

  const handleEditTrabajo = (trabajo: Trabajo) => {
    setEditingTrabajo(trabajo);
    setFormOpen(true);
  };

  const handleDeleteTrabajo = (trabajo: Trabajo) => {
    setTrabajoToDelete(trabajo);
    setDeleteDialogOpen(true);
  };

  const handleFormSubmit = (
    data: CreateTrabajoRequest | UpdateTrabajoRequest,
  ) => {
    if (editingTrabajo) {
      updateTrabajo({ id: editingTrabajo._id, data: data as UpdateTrabajoRequest });
    } else {
      createTrabajo(data as CreateTrabajoRequest);
    }
    setFormOpen(false);
    setEditingTrabajo(null);
  };

  const handleQuickCreateCliente = () => {
    setQuickClienteFormOpen(true);
  };

  const handleQuickClienteSubmit = (data: CreateClienteRequest) => {
    createCliente(data);
    setQuickClienteFormOpen(false);
  };

  const handleConfirmDelete = () => {
    if (trabajoToDelete) {
      deleteTrabajo(trabajoToDelete._id);
    }
    setDeleteDialogOpen(false);
    setTrabajoToDelete(null);
  };

  const handlePageChange = (
    _event: React.ChangeEvent<unknown>,
    newPage: number,
  ) => {
    setPage(newPage);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1); // Resetear a la primera página al buscar
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setFechaDesde(null);
    setFechaHasta(null);
    setPage(1);
  };

  return {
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
  };
};
