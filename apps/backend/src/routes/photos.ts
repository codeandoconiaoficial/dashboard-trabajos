import { Router } from 'express';
import { param } from 'express-validator';
import fs from 'fs/promises';
import path from 'path';
import { handleValidationErrors } from '../middleware/validation';
import { asyncHandler } from '../middleware/errorHandler';
import { Trabajo } from '../models/Trabajo';

const router = Router();

// Ruta de prueba para verificar el servicio
router.get('/test/:trabajoId', asyncHandler(async (req, res) => {
  const { trabajoId } = req.params;
  
  try {
    const trabajoPath = path.join(process.cwd(), 'public', trabajoId);
    const files = await fs.readdir(trabajoPath);
    
    res.json({
      success: true,
      trabajoId,
      path: trabajoPath,
      files: files
    });
  } catch (error) {
    res.json({
      success: false,
      trabajoId,
      error: 'Directorio no existe o error al leer'
    });
  }
}));

// Ruta para servir fotos de trabajos
router.get('/:trabajoId/:filename', asyncHandler(async (req, res) => {
  const { trabajoId, filename } = req.params;
  
  try {
    const filePath = path.join(process.cwd(), 'public', trabajoId, filename);
    
    // Verificar que el archivo existe
    await fs.access(filePath);
    
    // Establecer headers de CORS más permisivos
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    
    // Determinar el tipo de contenido
    const ext = path.extname(filename).toLowerCase();
    let contentType = 'application/octet-stream';
    
    switch (ext) {
      case '.jpg':
      case '.jpeg':
        contentType = 'image/jpeg';
        break;
      case '.png':
        contentType = 'image/png';
        break;
      case '.gif':
        contentType = 'image/gif';
        break;
      case '.webp':
        contentType = 'image/webp';
        break;
      case '.heic':
        contentType = 'image/heic';
        break;
    }
    
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=3600'); // Cache por 1 hora
    
    // Servir el archivo
    res.sendFile(filePath);
  } catch (error) {
    res.status(404).json({
      success: false,
      error: 'Foto no encontrada'
    });
  }
}));

export default router;
