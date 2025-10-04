import { Router, Request, Response } from 'express';
import { body } from 'express-validator';
import {
  googleAuth,
  googleCallback,
  logout,
  refreshToken,
  getCurrentUser,
  inviteUser,
  acceptInvitation
} from '../controllers/authController';
import { requireAuth, requireAdmin } from '../middleware/auth';
import { handleValidationErrors } from '../middleware/validation';

const router = Router();

// Rutas públicas
router.get('/google', googleAuth);
router.get('/google/callback', googleCallback);
router.post('/logout', logout);
router.post('/refresh-token', refreshToken);
router.post('/accept-invitation', [
  body('token').notEmpty().withMessage('Token requerido')
], handleValidationErrors, acceptInvitation);


// RUTA TEMPORAL: Crear usuario admin para pruebas (solo desarrollo)
if (process.env.NODE_ENV === 'development') {
  router.post('/create-admin', [
    body('email').isEmail().withMessage('Email inválido'),
    body('nombre').notEmpty().withMessage('Nombre requerido')
  ], handleValidationErrors, async (req: Request, res: Response) => {
  try {
    const { email, nombre } = req.body;
    const { User } = await import('../models/User');
    
    // Verificar si ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: 'El usuario ya existe'
      });
    }

    // Crear usuario admin
    const adminUser = new User({
      googleId: `admin_${Date.now()}`,
      nombre,
      email,
      rol: 'admin',
      estado: 'activo'
    });

    await adminUser.save();

    res.status(201).json({
      success: true,
      message: 'Usuario admin creado exitosamente',
      data: {
        userId: adminUser._id,
        email: adminUser.email,
        nombre: adminUser.nombre,
        rol: adminUser.rol
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error creando usuario admin',
      details: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
  });
}

  // RUTA TEMPORAL: Limpiar rate limiting (solo desarrollo)
  if (process.env.NODE_ENV === 'development') {
    router.post('/clear-rate-limit', async (req, res) => {
      // En desarrollo, simplemente devolver éxito
      res.json({
        success: true,
        message: 'Rate limiting ajustado para desarrollo'
      });
    });

    // RUTA TEMPORAL: Probar servicio de email (solo desarrollo)
    router.post('/test-email', [
      body('email').isEmail().withMessage('Email inválido'),
      body('nombre').notEmpty().withMessage('Nombre requerido')
    ], handleValidationErrors, async (req: Request, res: Response) => {
      try {
        const { email, nombre } = req.body;
        const { emailService } = await import('../services/EmailService');
        
        console.log('🧪 Iniciando prueba de email...');
        console.log('📋 Datos de prueba:', { email, nombre });
        
        // Verificar conexión primero
        const isConnected = await emailService.verifyConnection();
        if (!isConnected) {
          return res.status(500).json({
            success: false,
            error: 'Servicio de email no disponible',
            details: 'Verifica la configuración de EMAIL_PROVIDER_API_KEY'
          });
        }
        
        // Enviar email de prueba
        await emailService.sendInvitationEmail(email, nombre, 'test-token-123');
        
        res.json({
          success: true,
          message: 'Email de prueba enviado exitosamente',
          data: { email, nombre }
        });
        
      } catch (error: any) {
        console.error('❌ Error en prueba de email:', error);
        res.status(500).json({
          success: false,
          error: 'Error enviando email de prueba',
          details: error?.message || 'Error desconocido'
        });
      }
    });

  // RUTA TEMPORAL: Login simulado para pruebas
  router.post('/login-test', [
    body('email').isEmail().withMessage('Email inválido')
  ], handleValidationErrors, async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    const { User } = await import('../models/User');
    const jwt = await import('jsonwebtoken');
    
    // Buscar usuario
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Usuario no encontrado'
      });
    }

    // Generar tokens
    const accessToken = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET!,
      { expiresIn: '7d' }
    );

    // Configurar cookies
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000 // 15 minutos
    });

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 días
    });

    res.json({
    
      success: true,
      message: 'Login exitoso',
      data: {
        user: {
          _id: user._id,
          email: user.email,
          nombre: user.nombre,
          rol: user.rol,
          estado: user.estado
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error en el login',
      details: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
  });
}

// RUTA TEMPORAL: Verificar estado de autenticación
router.get('/status', (req, res) => {
  const hasAccessToken = !!req.cookies.accessToken;
  const hasRefreshToken = !!req.cookies.refreshToken;
  
  res.json({
    success: true,
    data: {
      hasAccessToken,
      hasRefreshToken,
      cookies: req.cookies,
      headers: req.headers
    }
  });
});

// Rutas protegidas
router.get('/me', requireAuth, getCurrentUser);
router.post('/invite', requireAuth, requireAdmin, [
  body('email').isEmail().withMessage('Email inválido'),
  body('rol').optional().isIn(['admin', 'empleado']).withMessage('Rol inválido')
], handleValidationErrors, inviteUser);

export default router;

