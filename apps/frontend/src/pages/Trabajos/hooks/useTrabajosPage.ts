import { useTrabajos } from "./useTrabajos";
import { useTrabajosPageState } from "./useTrabajosPageState";
import { useClientes } from "@/pages/Clientes/hooks/useClientes";

export const useTrabajosPage = () => {
  // Datos y mutaciones
  const {
    trabajos: _trabajos,
    totalPages: _totalPages,
    isLoading: _isLoading,
    error: _error,
    createTrabajo,
    updateTrabajo,
    deleteTrabajo,
  } = useTrabajos(1, 10, "", "", "");

  // Obtener clientes y función de creación
  const { clientes, createCliente, isCreating: isCreatingCliente } = useClientes();

  // Estado de la página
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
  } = useTrabajosPageState({ createTrabajo, updateTrabajo, deleteTrabajo, createCliente });

  // Obtener datos con los parámetros actuales
  const {
    trabajos: trabajosData,
    totalPages: totalPagesData,
    isLoading: isLoadingData,
    error: errorData,
  } = useTrabajos(
    page, 
    10, 
    searchTerm, 
    fechaDesde ? fechaDesde.toISOString() : "", 
    fechaHasta ? fechaHasta.toISOString() : ""
  );

  // Loading states
  const isCreating = false; // Se manejará en el componente
  const isUpdating = false; // Se manejará en el componente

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

    // Data
    trabajos: trabajosData,
    totalPages: totalPagesData,
    isLoading: isLoadingData,
    error: errorData,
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
  };
};
