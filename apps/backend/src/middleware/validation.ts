import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { ApiResponse } from '@pwa-dashboard/shared';

export const handleValidationErrors = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(error => ({
      field: error.type === 'field' ? error.path : 'unknown',
      message: error.msg,
      value: error.type === 'field' ? error.value : undefined
    }));

    const response: ApiResponse = {
      success: false,
      error: 'Datos de entrada inválidos',
      data: errorMessages
    };

    res.status(400).json(response);
    return;
  }

  next();
};

export const validateFileUpload = (req: Request, res: Response, next: NextFunction): void => {
  const incomingFiles = req.files as Express.Multer.File[] | undefined;
  if (!req.file && (!incomingFiles || incomingFiles.length === 0)) {
    res.status(400).json({
      success: false,
      error: 'No se encontraron archivos para subir'
    });
    return;
  }

  const files: Express.Multer.File[] = incomingFiles ? incomingFiles : [req.file as Express.Multer.File];
  const maxSize = 10 * 1024 * 1024; // 10MB
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/heic'];

  for (const file of files) {
    if (file.size > maxSize) {
      res.status(400).json({
        success: false,
        error: `El archivo ${file.originalname} es muy grande. Máximo 10MB`
      });
      return;
    }

    if (!allowedTypes.includes(file.mimetype)) {
      res.status(400).json({
        success: false,
        error: `Tipo de archivo no permitido: ${file.mimetype}. Solo se permiten imágenes`
      });
      return;
    }
  }

  next();
};

