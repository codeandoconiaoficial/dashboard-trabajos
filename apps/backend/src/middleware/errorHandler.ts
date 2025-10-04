import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '@pwa-dashboard/shared';

export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

export const createError = (message: string, statusCode: number = 500): AppError => {
  const error: AppError = new Error(message);
  error.statusCode = statusCode;
  error.isOperational = true;
  return error;
};

export const errorHandler = (
  error: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode = error.statusCode || 500;
  let message = error.message || 'Error interno del servidor';

  // Log del error
  console.error('Error:', {
    message: error.message,
    stack: error.stack,
    url: _req.url,
    method: _req.method,
    ip: _req.ip,
    userAgent: _req.get('User-Agent'),
    timestamp: new Date().toISOString()
  });

  // Errores específicos de MongoDB
  if (error.name === 'CastError') {
    statusCode = 400;
    message = 'ID inválido';
  }

  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = 'Datos de validación inválidos';
  }

  if (error.name === 'MongoError' && (error as { code?: number }).code === 11000) {
    statusCode = 409;
    message = 'Recurso duplicado';
  }

  // Errores de JWT
  if (error.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Token inválido';
  }

  if (error.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expirado';
  }

  // Errores de Multer
  if (error.name === 'MulterError') {
    statusCode = 400;
    const multerCode = (error as { code?: string }).code;
    if (multerCode === 'LIMIT_FILE_SIZE') {
      message = 'Archivo muy grande';
    } else if (multerCode === 'LIMIT_FILE_COUNT') {
      message = 'Demasiados archivos';
    } else {
      message = 'Error al procesar archivo';
    }
  }

  const response: ApiResponse = {
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
  };

  res.status(statusCode).json(response);
};

export const notFoundHandler = (req: Request, res: Response, next: NextFunction): void => {
  const error = createError(`Ruta no encontrada: ${req.originalUrl}`, 404);
  next(error);
};

export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown> | void
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

