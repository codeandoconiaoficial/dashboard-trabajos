import { useState, useEffect } from "react";
import { useMutationWithAuth } from "@/hooks/useMutationWithAuth";
import { useQueryClient } from "@tanstack/react-query";
import { FotoMetadata } from "@pwa-dashboard/shared";
import { apiService } from "@/services/api";

export const useTrabajoPhotos = (trabajoId: string) => {
  const [photos, setPhotos] = useState<FotoMetadata[]>([]);
  const queryClient = useQueryClient();

  // Función para invalidar todas las consultas relacionadas con trabajos
  const invalidateAllTrabajoQueries = () => {
    // Invalidación específica por claves conocidas
    queryClient.invalidateQueries({ queryKey: ["trabajo", trabajoId] });
    queryClient.invalidateQueries({ queryKey: ["trabajos"] });
    queryClient.invalidateQueries({ queryKey: ["trabajoStats"] });
    queryClient.invalidateQueries({ queryKey: ["photos", trabajoId] });
    
    // Invalidación por patrón para capturar todas las variaciones
    queryClient.invalidateQueries({ 
      predicate: (query) => {
        const queryKey = query.queryKey;
        if (!Array.isArray(queryKey)) return false;
        
        const firstKey = queryKey[0];
        return firstKey === "trabajo" || 
               firstKey === "trabajos" || 
               firstKey === "trabajoStats" ||
               firstKey === "photos";
      }
    });
    
    console.log('🔄 Invalidación completa de consultas de trabajos ejecutada');
  };

  // Mutación para subir fotos
  const uploadPhotosMutation = useMutationWithAuth({
    mutationFn: async (files: File[]) => {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append("photos", file);
      });

      const response = await apiService.post<{ success: boolean; data: FotoMetadata[] }>(
        `/trabajos/${trabajoId}/fotos`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data!;
    },
    onSuccess: (data) => {
      setPhotos((prev) => [...prev, ...data.data]);
      invalidateAllTrabajoQueries();
    },
    onError: (error) => {
      console.error("Error uploading photos:", error);
    },
  });

  // Mutación para eliminar foto
  const deletePhotoMutation = useMutationWithAuth({
    mutationFn: async (photoId: string) => {
      const response = await apiService.delete<{ success: boolean }>(
        `/trabajos/${trabajoId}/fotos/${photoId}`
      );
      return response.data!;
    },
    onSuccess: (_, photoId) => {
      console.log('✅ Hook: Foto eliminada exitosamente, actualizando estado local:', photoId);
      setPhotos((prev) => {
        const newPhotos = prev.filter((photo) => photo._id !== photoId);
        console.log('📊 Hook: Estado anterior:', prev.length, 'fotos, nuevo estado:', newPhotos.length, 'fotos');
        return newPhotos;
      });
      invalidateAllTrabajoQueries();
    },
    onError: (error) => {
      console.error("Error deleting photo:", error);
    },
  });

  const uploadPhotos = (files: File[]) => {
    uploadPhotosMutation.mutate(files);
  };

  const deletePhoto = (photoId: string) => {
    deletePhotoMutation.mutate(photoId);
  };

  // Invalidar consultas cuando el componente se desmonte para asegurar datos frescos
  useEffect(() => {
    return () => {
      // Solo invalidar si hay cambios pendientes
      if (uploadPhotosMutation.isPending || deletePhotoMutation.isPending) {
        invalidateAllTrabajoQueries();
      }
    };
  }, [uploadPhotosMutation.isPending, deletePhotoMutation.isPending]);

  return {
    photos,
    setPhotos,
    uploadPhotos,
    deletePhoto,
    isUploading: uploadPhotosMutation.isPending,
    isDeleting: deletePhotoMutation.isPending,
  };
};
