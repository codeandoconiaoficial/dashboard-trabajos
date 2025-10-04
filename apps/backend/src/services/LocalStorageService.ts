import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

export class LocalStorageService {
  private basePath: string;

  constructor() {
    this.basePath = path.join(process.cwd(), 'public');
    this.initializeDirectories();
  }

  private async initializeDirectories(): Promise<void> {
    try {
      await fs.mkdir(this.basePath, { recursive: true });
      console.log('📁 Directorio public inicializado:', this.basePath);
    } catch (error) {
      console.error('❌ Error inicializando directorio public:', error);
    }
  }

  /**
   * Genera un nombre legible para el archivo
   */
  private generateReadableFilename(originalName: string): string {
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[-:]/g, '').replace('T', '_');
    const baseName = path.parse(originalName).name;
    const extension = path.extname(originalName);
    
    // Limpiar el nombre base de caracteres especiales
    const cleanBaseName = baseName
      .replace(/[^a-zA-Z0-9\s]/g, '') // Remover caracteres especiales
      .replace(/\s+/g, '_') // Reemplazar espacios con guiones bajos
      .substring(0, 30); // Limitar a 30 caracteres
    
    return `${timestamp}_${cleanBaseName}${extension}`;
  }

  /**
   * Crea la estructura de carpetas para un trabajo específico
   */
  private async createTrabajoDirectory(trabajoId: string): Promise<string> {
    const trabajoPath = path.join(this.basePath, trabajoId);
    await fs.mkdir(trabajoPath, { recursive: true });
    return trabajoPath;
  }

  /**
   * Sube una foto a la carpeta del trabajo
   */
  async uploadPhoto(
    buffer: Buffer,
    originalName: string,
    mimeType: string,
    trabajoId: string
  ): Promise<{
    filename: string;
    path: string;
    url: string;
    size: number;
    mimeType: string;
  }> {
    try {
      console.log('🚀 Iniciando subida de foto:', {
        originalName,
        mimeType,
        trabajoId,
        bufferSize: buffer.length
      });

      // Crear directorio del trabajo
      const trabajoPath = await this.createTrabajoDirectory(trabajoId);
      console.log('📁 Directorio del trabajo creado:', trabajoPath);
      
      // Generar nombre legible para el archivo
      const readableFilename = this.generateReadableFilename(originalName);
      const filePath = path.join(trabajoPath, readableFilename);
      console.log('📝 Archivo a escribir:', filePath);
      
      // Escribir archivo
      await fs.writeFile(filePath, buffer);
      console.log('✅ Archivo escrito exitosamente');
      
      // Verificar que el archivo existe
      const stats = await fs.stat(filePath);
      console.log('📊 Estadísticas del archivo:', {
        size: stats.size,
        created: stats.birthtime
      });
      
      // Generar URL pública
      const publicUrl = `/public/${trabajoId}/${readableFilename}`;
      
      console.log('📸 Foto subida exitosamente:', {
        originalName,
        readableFilename,
        trabajoId,
        size: buffer.length,
        url: publicUrl,
        filePath
      });

      return {
        filename: readableFilename,
        path: filePath,
        url: publicUrl,
        size: buffer.length,
        mimeType
      };
    } catch (error) {
      console.error('❌ Error subiendo foto:', error);
      throw new Error('Error al subir la foto');
    }
  }

  /**
   * Elimina una foto del almacenamiento local
   */
  async deletePhoto(trabajoId: string, filename: string): Promise<void> {
    try {
      const filePath = path.join(this.basePath, trabajoId, filename);
      await fs.unlink(filePath);
      console.log('🗑️ Foto eliminada:', filePath);
    } catch (error) {
      console.error('❌ Error eliminando foto:', error);
      throw new Error('Error al eliminar la foto');
    }
  }

  /**
   * Elimina todas las fotos de un trabajo
   */
  async deleteTrabajoPhotos(trabajoId: string): Promise<void> {
    try {
      const trabajoPath = path.join(this.basePath, trabajoId);
      const files = await fs.readdir(trabajoPath);
      
      for (const file of files) {
        const filePath = path.join(trabajoPath, file);
        await fs.unlink(filePath);
      }
      
      // Eliminar directorio del trabajo
      await fs.rmdir(trabajoPath);
      
      console.log('🗑️ Todas las fotos del trabajo eliminadas:', trabajoId);
    } catch (error) {
      console.error('❌ Error eliminando fotos del trabajo:', error);
      // No lanzar error si el directorio no existe
    }
  }

  /**
   * Obtiene información de una foto
   */
  async getPhotoInfo(trabajoId: string, filename: string): Promise<{
    exists: boolean;
    path: string;
    url: string;
    size?: number;
  }> {
    try {
      const filePath = path.join(this.basePath, trabajoId, filename);
      const stats = await fs.stat(filePath);
      
      return {
        exists: true,
        path: filePath,
        url: `/public/${trabajoId}/${filename}`,
        size: stats.size
      };
    } catch (error) {
      return {
        exists: false,
        path: '',
        url: ''
      };
    }
  }
}

export const localStorageService = new LocalStorageService();
