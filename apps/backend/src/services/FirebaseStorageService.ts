import { bucket } from '../config/firebase';
import { FotoMetadata } from '@pwa-dashboard/shared';
import { v4 as uuidv4 } from 'uuid';

export class FirebaseStorageService {
  /**
   * Subir una foto a Firebase Storage
   */
  async uploadPhoto(
    buffer: Buffer,
    originalName: string,
    mimeType: string,
    trabajoId: string
  ): Promise<{
    filename: string;
    originalName: string;
    url: string;
    mimeType: string;
    size: number;
  }> {
    try {
      // Generar nombre único para el archivo
      const extension = originalName.split('.').pop() || 'jpg';
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const cleanName = originalName.replace(/[^a-zA-Z0-9.-]/g, '_');
      const filename = `${timestamp}_${cleanName}`;
      
      const filePath = `trabajos/${trabajoId}/${filename}`;
      
      // Subir archivo a Firebase Storage
      const file = bucket.file(filePath);
      
      await file.save(buffer, {
        metadata: {
          contentType: mimeType,
          metadata: {
            trabajoId,
            originalName,
            uploadedAt: new Date().toISOString(),
          },
        },
      });

      // Hacer el archivo público
      await file.makePublic();

      // Obtener URL pública
      const url = `https://storage.googleapis.com/${bucket.name}/${filePath}`;

      console.log('📸 Foto subida a Firebase Storage:', {
        filename,
        originalName,
        url,
        size: buffer.length,
      });

      return {
        filename,
        originalName,
        url,
        mimeType,
        size: buffer.length,
      };

    } catch (error) {
      console.error('❌ Error subiendo foto a Firebase Storage:', error);
      throw new Error('Error al subir la foto');
    }
  }

  /**
   * Eliminar una foto de Firebase Storage
   */
  async deletePhoto(trabajoId: string, filename: string): Promise<void> {
    try {
      const filePath = `trabajos/${trabajoId}/${filename}`;
      const file = bucket.file(filePath);
      
      await file.delete();
      
      console.log('🗑️ Foto eliminada de Firebase Storage:', filePath);
      
    } catch (error) {
      console.error('❌ Error eliminando foto de Firebase Storage:', error);
      throw new Error('Error al eliminar la foto');
    }
  }

  /**
   * Eliminar todas las fotos de un trabajo
   */
  async deleteTrabajoPhotos(trabajoId: string): Promise<void> {
    try {
      const [files] = await bucket.getFiles({
        prefix: `trabajos/${trabajoId}/`,
      });

      const deletePromises = files.map(file => file.delete());
      await Promise.all(deletePromises);

      console.log(`🗑️ ${files.length} fotos eliminadas del trabajo ${trabajoId}`);
      
    } catch (error) {
      console.error('❌ Error eliminando fotos del trabajo:', error);
      throw new Error('Error al eliminar las fotos del trabajo');
    }
  }

  /**
   * Obtener URL de descarga de una foto
   */
  async getPhotoUrl(trabajoId: string, filename: string): Promise<string> {
    try {
      const filePath = `trabajos/${trabajoId}/${filename}`;
      const file = bucket.file(filePath);
      
      const [url] = await file.getSignedUrl({
        action: 'read',
        expires: Date.now() + 24 * 60 * 60 * 1000, // 24 horas
      });

      return url;
      
    } catch (error) {
      console.error('❌ Error obteniendo URL de foto:', error);
      throw new Error('Error al obtener la URL de la foto');
    }
  }
}

export const firebaseStorageService = new FirebaseStorageService();

