import React, { useState, useRef } from "react";
import {
  Box,
  Button,
  Typography,
  IconButton,
  Alert,
  CircularProgress,
  Card,
  CardMedia,
  CardActions,
  Grid,
} from "@mui/material";
import {
  CloudUpload,
  Delete,
  PhotoCamera,
  Image,
} from "@mui/icons-material";
import { FotoMetadata } from "@pwa-dashboard/shared";

interface PhotoUploadProps {
  trabajoId: string;
  existingPhotos: FotoMetadata[];
  onPhotosUploaded: (photos: FotoMetadata[]) => void;
  onPhotoDeleted: (photoId: string) => void;
  isLoading?: boolean;
}

const PhotoUpload: React.FC<PhotoUploadProps> = ({
  trabajoId,
  existingPhotos,
  onPhotosUploaded,
  onPhotoDeleted,
  isLoading = false,
}) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setError(null);
    setUploading(true);

    try {
      const formData = new FormData();
      Array.from(files).forEach((file) => {
        formData.append("photos", file);
      });

      const response = await fetch(`http://localhost:4000/api/v1/trabajos/${trabajoId}/fotos`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Error al subir las fotos");
      }

      const result = await response.json();
      onPhotosUploaded(result.data);
      
      // Limpiar el input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setUploading(false);
    }
  };

  const handleDeletePhoto = async (photoId: string) => {
    console.log('🗑️ Frontend: Intentando eliminar foto con ID:', photoId);
    console.log('🗑️ Frontend: URL:', `http://localhost:4000/api/v1/trabajos/${trabajoId}/fotos/${photoId}`);
    
    try {
      const response = await fetch(`http://localhost:4000/api/v1/trabajos/${trabajoId}/fotos/${photoId}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Error al eliminar la foto");
      }

      onPhotoDeleted(photoId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al eliminar la foto");
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <PhotoCamera color="primary" />
        Fotos del Trabajo
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Botón de subida */}
      <Box sx={{ mb: 3 }}>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileSelect}
          style={{ display: "none" }}
          disabled={uploading || isLoading}
        />
        <Button
          variant="outlined"
          startIcon={uploading ? <CircularProgress size={20} /> : <CloudUpload />}
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading || isLoading}
          sx={{ mb: 2 }}
        >
          {uploading ? "Subiendo..." : "Subir Fotos"}
        </Button>
        <Typography variant="body2" color="text.secondary">
          Formatos permitidos: JPG, PNG, WebP, HEIC. Máximo 10MB por foto.
        </Typography>
      </Box>

      {/* Galería de fotos existentes */}
      {existingPhotos.length > 0 && (
        <Box>
          <Typography variant="subtitle1" gutterBottom>
            Fotos subidas ({existingPhotos.length})
          </Typography>
          <Grid container spacing={2}>
            {existingPhotos.map((photo, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card sx={{ position: "relative" }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={`http://localhost:4000/images/${trabajoId}/${photo.filename}`}
                    alt={photo.originalName}
                    sx={{ objectFit: "cover" }}
                  />
                  <CardActions sx={{ justifyContent: "space-between", p: 1 }}>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="caption" display="block" noWrap title={photo.originalName}>
                        {photo.originalName}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" display="block" noWrap>
                        📁 {photo.filename}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {formatFileSize(photo.size)} • {formatDate(photo.createdAt)}
                      </Typography>
                    </Box>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => {
                        console.log('🗑️ Frontend: Click en eliminar foto, ID:', photo._id);
                        if (photo._id) {
                          handleDeletePhoto(photo._id);
                        } else {
                          console.error('❌ Frontend: Foto no tiene _id');
                        }
                      }}
                      disabled={isLoading}
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {existingPhotos.length === 0 && (
        <Box
          sx={{
            textAlign: "center",
            py: 4,
            border: "2px dashed",
            borderColor: "divider",
            borderRadius: 2,
          }}
        >
          <Image sx={{ fontSize: 48, color: "text.secondary", mb: 2 }} />
          <Typography variant="body1" color="text.secondary">
            No hay fotos subidas para este trabajo
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Haz clic en "Subir Fotos" para agregar imágenes
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default PhotoUpload;
