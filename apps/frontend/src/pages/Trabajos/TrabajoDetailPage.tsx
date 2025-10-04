import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  Button,
  Chip,
  Grid,
  CircularProgress,
  Alert,
} from "@mui/material";
import {
  ArrowBack,
  Work,
  CalendarToday,
  Person,
  Edit,
  Delete,
} from "@mui/icons-material";
import { useTrabajoById } from "./hooks/useTrabajoById";
import { useTrabajoDetailActions } from "./hooks/useTrabajoDetailActions";
import { useTrabajoPhotos } from "./hooks/useTrabajoPhotos";
import TrabajoEditForm from "./components/TrabajoEditForm/TrabajoEditForm";
import PhotoUpload from "./components/PhotoUpload/PhotoUpload";
import ConfirmationDialog from "@/components/ConfirmationDialog/ConfirmationDialog";
import PageLayout from "@/components/PageLayout/PageLayout";
import { getClienteNombre, getClienteEmail, getClienteDni } from "@/utils/trabajoUtils";

const TrabajoDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { trabajo, isLoading, error } = useTrabajoById(id!);
  const {
    isEditing,
    handleEdit,
    handleSave,
    handleCancel,
    handleDelete,
    handleConfirmDelete,
    handleCancelDelete,
    showDeleteDialog,
    isUpdating,
    isDeleting,
  } = useTrabajoDetailActions(trabajo);

  const {
    photos,
    setPhotos,
    isUploading,
    isDeleting: isDeletingPhoto,
  } = useTrabajoPhotos(id!);

  // Sincronizar fotos del trabajo con el estado local
  React.useEffect(() => {
    if (trabajo?.fotosIniciales) {
      setPhotos(trabajo.fotosIniciales);
    }
  }, [trabajo?.fotosIniciales, setPhotos]);

  const handleBackToDashboard = () => {
    navigate("/dashboard");
  };

  const handleBackToTrabajos = () => {
    navigate("/trabajos");
  };

  if (isLoading) {
    return (
      <PageLayout breadcrumbs={[
        { label: "Trabajos", path: "/trabajos" },
        { label: "Detalle del Trabajo" }
      ]}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress />
        </Box>
      </PageLayout>
    );
  }

  if (error) {
    return (
      <PageLayout breadcrumbs={[
        { label: "Trabajos", path: "/trabajos" },
        { label: "Detalle del Trabajo" }
      ]}>
        <Box p={3}>
          <Alert severity="error">
            Error al cargar el trabajo: {error.message}
          </Alert>
          <Button onClick={handleBackToDashboard} startIcon={<ArrowBack />} sx={{ mt: 2 }}>
            Volver al Dashboard
          </Button>
        </Box>
      </PageLayout>
    );
  }

  if (!trabajo) {
    return (
      <PageLayout breadcrumbs={[
        { label: "Trabajos", path: "/trabajos" },
        { label: "Detalle del Trabajo" }
      ]}>
        <Box p={3}>
          <Alert severity="warning">
            Trabajo no encontrado
          </Alert>
          <Button onClick={handleBackToDashboard} startIcon={<ArrowBack />} sx={{ mt: 2 }}>
            Volver al Dashboard
          </Button>
        </Box>
      </PageLayout>
    );
  }

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case "completado":
        return "success";
      case "en progreso":
        return "warning";
      case "cancelado":
        return "error";
      default:
        return "default";
    }
  };

  const getPrioridadColor = (prioridad: number) => {
    if (prioridad >= 8) return "error";
    if (prioridad >= 6) return "warning";
    if (prioridad >= 4) return "info";
    return "default";
  };

  const getPrioridadLabel = (prioridad: number) => {
    if (prioridad >= 8) return "Alta";
    if (prioridad >= 6) return "Media-Alta";
    if (prioridad >= 4) return "Media";
    return "Baja";
  };

  return (
    <PageLayout breadcrumbs={[
      { label: "Trabajos", path: "/trabajos" },
      { label: "Detalle del Trabajo" }
    ]}>
      <Box p={3}>
        {/* Header con acciones */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
          <Typography variant="h4" component="h1">
            Detalle del Trabajo
          </Typography>
          {!isEditing && (
            <Box sx={{ display: "flex", gap: 1 }}>
              <Button
                variant="outlined"
                startIcon={<Edit />}
                onClick={handleEdit}
                disabled={isDeleting}
              >
                Editar
              </Button>
              <Button
                variant="outlined"
                color="error"
                startIcon={<Delete />}
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Eliminando..." : "Eliminar"}
              </Button>
            </Box>
          )}
        </Box>

        {/* Contenido principal */}
        <Grid container spacing={3}>
          {/* Información del trabajo */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3 }}>
              {isEditing ? (
                <TrabajoEditForm
                  trabajo={trabajo}
                  onSave={handleSave}
                  onCancel={handleCancel}
                  isLoading={isUpdating}
                />
              ) : (
                <>
                  <Typography variant="h6" gutterBottom sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Work color="primary" />
                    Información del Trabajo
                  </Typography>
                  
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <Typography variant="body1">
                        <strong>Dirección:</strong> {trabajo.direccion}
                      </Typography>
                    </Grid>
                    
                    {trabajo.indicacionesPreliminares && (
                      <Grid item xs={12}>
                        <Typography variant="body1">
                          <strong>Indicaciones:</strong> {trabajo.indicacionesPreliminares}
                        </Typography>
                      </Grid>
                    )}
                    
                    <Grid item xs={12} sm={6}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Typography variant="body1">
                          <strong>Estado:</strong>
                        </Typography>
                        <Chip
                          label={trabajo.estado}
                          color={getEstadoColor(trabajo.estado)}
                          size="small"
                          variant="outlined"
                        />
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Typography variant="body1">
                          <strong>Prioridad:</strong>
                        </Typography>
                        <Chip
                          label={`${trabajo.prioridad} (${getPrioridadLabel(trabajo.prioridad)})`}
                          color={getPrioridadColor(trabajo.prioridad)}
                          size="small"
                          variant="outlined"
                        />
                      </Box>
                    </Grid>
                  </Grid>
                </>
              )}
            </Paper>
          </Grid>

          {/* Información del cliente y fechas */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Person color="primary" />
                Cliente
              </Typography>
              
              {getClienteNombre(trabajo) !== "Cliente no especificado" ? (
                <Box>
                  <Typography variant="body1">
                    <strong>Nombre:</strong> {getClienteNombre(trabajo)}
                  </Typography>
                  {getClienteEmail(trabajo) && (
                    <Typography variant="body1">
                      <strong>Email:</strong> {getClienteEmail(trabajo)}
                    </Typography>
                  )}
                  {getClienteDni(trabajo) && (
                    <Typography variant="body1">
                      <strong>DNI:</strong> {getClienteDni(trabajo)}
                    </Typography>
                  )}
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  Información del cliente no disponible
                </Typography>
              )}
            </Paper>

            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <CalendarToday color="primary" />
                Fechas
              </Typography>
              
              <Typography variant="body1">
                <strong>Fecha del Trabajo:</strong>{" "}
                {new Date(trabajo.fechaTrabajo).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </Typography>
              
              <Typography variant="body1">
                <strong>Creado:</strong>{" "}
                {new Date(trabajo.createdAt).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Typography>
              
              <Typography variant="body1">
                <strong>Última actualización:</strong>{" "}
                {new Date(trabajo.updatedAt).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Sección de fotos */}
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <PhotoUpload
                trabajoId={trabajo._id}
                existingPhotos={photos}
                onPhotosUploaded={(newPhotos) => {
                  setPhotos((prev) => [...prev, ...newPhotos]);
                }}
                onPhotoDeleted={(photoId) => {
                  console.log('🗑️ TrabajoDetailPage: Eliminando foto con ID:', photoId);
                  setPhotos((prev) => {
                    const newPhotos = prev.filter((photo) => photo._id !== photoId);
                    console.log('📊 TrabajoDetailPage: Estado anterior:', prev.length, 'fotos, nuevo estado:', newPhotos.length, 'fotos');
                    return newPhotos;
                  });
                }}
                isLoading={isUploading || isDeletingPhoto}
              />
            </Paper>
          </Grid>
        </Grid>

        {/* Botones de navegación */}
        <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
          <Button
            variant="contained"
            onClick={handleBackToDashboard}
            startIcon={<ArrowBack />}
            disabled={isEditing || isUpdating || isDeleting}
          >
            Volver al Dashboard
          </Button>
          <Button
            variant="outlined"
            onClick={handleBackToTrabajos}
            disabled={isEditing || isUpdating || isDeleting}
          >
            Ver Todos los Trabajos
          </Button>
        </Box>

        {/* Diálogo de confirmación para eliminar */}
        <ConfirmationDialog
          open={showDeleteDialog}
          title="Eliminar Trabajo"
          message={`¿Estás seguro de que quieres eliminar este trabajo? Esta acción no se puede deshacer.`}
          confirmText="Eliminar"
          cancelText="Cancelar"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
          isLoading={isDeleting}
          confirmColor="error"
        />

      </Box>
    </PageLayout>
  );
};

export default TrabajoDetailPage;
