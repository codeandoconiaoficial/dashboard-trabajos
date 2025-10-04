import { google } from 'googleapis';
import { GoogleDriveFile } from '@pwa-dashboard/shared';
import { generateFolderName, formatDateForFolder, sanitizeFileName } from '@pwa-dashboard/shared';

export class GoogleDriveService {
  private drive: ReturnType<typeof google.drive> | null = null;
  private rootFolderId: string;

  constructor() {
    this.rootFolderId = process.env.DRIVE_ROOT_FOLDER_ID || '';
    this.initializeDrive();
  }

  private initializeDrive(): void {
    try {
      const serviceAccountEmail = process.env.GOOGLE_DRIVE_SERVICE_ACCOUNT_EMAIL;
      const serviceAccountKey = process.env.GOOGLE_DRIVE_PRIVATE_KEY;

      if (!serviceAccountEmail || !serviceAccountKey) {
        console.warn('Google Service Account credentials not found - Google Drive features will be disabled');
        this.drive = null;
        return;
      }

      const auth = new google.auth.GoogleAuth({
        credentials: {
          client_email: serviceAccountEmail,
          private_key: serviceAccountKey.replace(/\\n/g, '\n'),
        },
        scopes: ['https://www.googleapis.com/auth/drive'],
      });

      this.drive = google.drive({ version: 'v3', auth });
      console.log('Google Drive service initialized');
    } catch (error) {
      console.error('Error initializing Google Drive service:', error);
      throw error;
    }
  }

  async createFolderIfNotExists(parentId: string, folderName: string): Promise<string> {
    try {
      if (!this.drive) {
        throw new Error('Google Drive service not initialized - check credentials');
      }
      
      // Buscar si la carpeta ya existe
      const response = await this.drive.files.list({
        q: `name='${folderName}' and parents in '${parentId}' and mimeType='application/vnd.google-apps.folder' and trashed=false`,
        fields: 'files(id, name)',
      });

      if (response.data.files && response.data.files.length > 0) {
        return response.data.files[0].id || '';
      }

      // Crear la carpeta si no existe
      const folderMetadata = {
        name: folderName,
        parents: [parentId],
        mimeType: 'application/vnd.google-apps.folder',
      };

      const folder = await this.drive.files.create({
        requestBody: folderMetadata,
        fields: 'id',
      });

      return folder.data.id || '';
    } catch (error) {
      console.error('Error creating folder:', error);
      throw error;
    }
  }

  async uploadFile(
    fileBuffer: Buffer,
    fileName: string,
    mimeType: string,
    parentFolderId: string
  ): Promise<GoogleDriveFile> {
    try {
      if (!this.drive) {
        throw new Error('Google Drive service not initialized - check credentials');
      }
      
      const sanitizedFileName = sanitizeFileName(fileName);
      
      const fileMetadata = {
        name: sanitizedFileName,
        parents: [parentFolderId],
      };

      const media = {
        mimeType,
        body: fileBuffer,
      };

      const file = await this.drive.files.create({
        requestBody: fileMetadata,
        media,
        fields: 'id,name,mimeType,size,webViewLink,webContentLink,createdTime,modifiedTime',
      });

      return {
        id: file.data.id || '',
        name: file.data.name || '',
        mimeType: file.data.mimeType || '',
        size: file.data.size || '0',
        webViewLink: file.data.webViewLink || '',
        webContentLink: file.data.webContentLink || '',
        createdTime: file.data.createdTime || '',
        modifiedTime: file.data.modifiedTime || '',
      };
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  }

  async getOrCreateClientFolder(clienteNombre: string, clienteId: string): Promise<string> {
    try {
      const folderName = generateFolderName(clienteNombre, clienteId);
      return await this.createFolderIfNotExists(this.rootFolderId, folderName);
    } catch (error) {
      console.error('Error getting/creating client folder:', error);
      throw error;
    }
  }

  async getOrCreateDateFolder(
    clienteFolderId: string,
    fechaTrabajo: Date
  ): Promise<string> {
    try {
      const { year, month, day } = formatDateForFolder(fechaTrabajo);
      
      // Crear estructura año/mes/día
      const yearFolderId = await this.createFolderIfNotExists(clienteFolderId, year);
      const monthFolderId = await this.createFolderIfNotExists(yearFolderId, month);
      const dayFolderId = await this.createFolderIfNotExists(monthFolderId, day);
      
      return dayFolderId;
    } catch (error) {
      console.error('Error getting/creating date folder:', error);
      throw error;
    }
  }

  async uploadPhotoToWorkFolder(
    fileBuffer: Buffer,
    fileName: string,
    mimeType: string,
    clienteNombre: string,
    clienteId: string,
    fechaTrabajo: Date
  ): Promise<GoogleDriveFile> {
    try {
      // Obtener o crear carpeta del cliente
      const clienteFolderId = await this.getOrCreateClientFolder(clienteNombre, clienteId);
      
      // Obtener o crear carpeta de fecha
      const dateFolderId = await this.getOrCreateDateFolder(clienteFolderId, fechaTrabajo);
      
      // Subir archivo
      return await this.uploadFile(fileBuffer, fileName, mimeType, dateFolderId);
    } catch (error) {
      console.error('Error uploading photo to work folder:', error);
      throw error;
    }
  }

  async deleteFile(fileId: string): Promise<void> {
    try {
      if (!this.drive) {
        throw new Error('Google Drive service not initialized - check credentials');
      }
      
      await this.drive.files.delete({
        fileId,
      });
    } catch (error) {
      console.error('Error deleting file:', error);
      throw error;
    }
  }

  async getFileInfo(fileId: string): Promise<GoogleDriveFile | null> {
    try {
      if (!this.drive) {
        throw new Error('Google Drive service not initialized - check credentials');
      }
      
      const response = await this.drive.files.get({
        fileId,
        fields: 'id,name,mimeType,size,webViewLink,webContentLink,createdTime,modifiedTime',
      });

      return {
        id: response.data.id || '',
        name: response.data.name || '',
        mimeType: response.data.mimeType || '',
        size: response.data.size || '0',
        webViewLink: response.data.webViewLink || '',
        webContentLink: response.data.webContentLink || '',
        createdTime: response.data.createdTime || '',
        modifiedTime: response.data.modifiedTime || '',
      };
    } catch (error) {
      console.error('Error getting file info:', error);
      return null;
    }
  }
}

// Lazy initialization to avoid errors on startup
let googleDriveServiceInstance: GoogleDriveService | null = null;

export const getGoogleDriveService = (): GoogleDriveService => {
  if (!googleDriveServiceInstance) {
    googleDriveServiceInstance = new GoogleDriveService();
  }
  return googleDriveServiceInstance;
};

export const googleDriveService = getGoogleDriveService();

