import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models';
import { User as SharedUser, UserRole } from '@pwa-dashboard/shared';

// Extender el namespace de Express para evitar conflictos
declare global {
  namespace Express {
    interface User extends SharedUser {}
  }
}

export interface AuthRequest extends Request {
  user?: SharedUser;
}

export const requireAuth = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const token = req.cookies.accessToken || req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      res.status(401).json({
        success: false,
        error: 'Token de acceso requerido'
      });
      return;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
    const user = await User.findById(decoded.userId).select('-invitationToken');

    if (!user) {
      res.status(401).json({
        success: false,
        error: 'Usuario no encontrado'
      });
      return;
    }

    if (user.estado !== 'activo') {
      res.status(401).json({
        success: false,
        error: 'Usuario no activo'
      });
      return;
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(401).json({
      success: false,
      error: 'Token inválido'
    });
  }
};

export const requireRole = (roles: UserRole | UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Autenticación requerida'
      });
      return;
    }

    const userRoles = Array.isArray(roles) ? roles : [roles];
    
    if (!userRoles.includes(req.user.rol)) {
      res.status(403).json({
        success: false,
        error: 'Permisos insuficientes'
      });
      return;
    }

    next();
  };
};

export const requireAdmin = requireRole('admin');

export const optionalAuth = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const token = req.cookies.accessToken || req.headers.authorization?.replace('Bearer ', '');

    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
      const user = await User.findById(decoded.userId).select('-invitationToken');
      
      if (user && user.estado === 'activo') {
        req.user = user;
      }
    }

    next();
  } catch (error) {
    // En optional auth, no fallamos si el token es inválido
    next();
  }
};

