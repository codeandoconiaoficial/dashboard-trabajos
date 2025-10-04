import express from 'express';
import path from 'path';

/**
 * Middleware para servir archivos estáticos desde la carpeta public
 */
export const serveStaticFiles = express.static(
  path.join(process.cwd(), 'public'),
  {
    // Configuración para archivos de imágenes
    setHeaders: (res, filePath) => {
      // Headers de CORS para permitir acceso desde el frontend
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
      
      // Cache por 1 hora para archivos de imágenes
      if (filePath.match(/\.(jpg|jpeg|png|gif|webp|heic)$/i)) {
        res.setHeader('Cache-Control', 'public, max-age=3600');
      }
      
      // Headers de seguridad
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('X-Frame-Options', 'DENY');
    }
  }
);
