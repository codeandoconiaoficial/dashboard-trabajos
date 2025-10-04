import { Request, Response, NextFunction } from 'express';
import passport from 'passport';
import jwt from 'jsonwebtoken';
import { User } from '../models';
import { AuthRequest } from '../middleware/auth';
import { asyncHandler, createError } from '../middleware/errorHandler';
import { emailService } from '../services/EmailService';
import { generateInvitationToken, INVITATION_TOKEN_EXPIRY_HOURS } from '@pwa-dashboard/shared';

export const googleAuth = passport.authenticate('google', {
  scope: ['profile', 'email']
});

export const googleCallback = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  passport.authenticate('google', async (err: unknown, user: { id: string; displayName: string; emails: { value: string }[] } | false, _info: unknown) => {
    if (err) {
      return next(createError('Error en autenticación con Google', 500));
    }

    if (!user) {
      return res.redirect(`${process.env.FRONTEND_URL}/login?error=auth_failed`);
    }

    try {
      // Buscar usuario existente
      let existingUser = await User.findOne({ googleId: user.id });

      if (existingUser) {
        // Usuario existente - verificar si está invitado
        if (existingUser.estado === 'invitado') {
          existingUser.estado = 'activo';
          existingUser.invitationToken = undefined;
          existingUser.invitationExpiresAt = undefined;
          await existingUser.save();

          // Enviar email de bienvenida
          try {
            await emailService.sendWelcomeEmail(existingUser.email, existingUser.nombre);
          } catch (emailError) {
            console.error('Error sending welcome email:', emailError);
          }
        }
      } else {
        // Nuevo usuario - crear como empleado invitado
        existingUser = new User({
          googleId: user.id,
          nombre: user.displayName,
          email: user.emails[0].value,
          rol: 'empleado',
          estado: 'invitado'
        });
        await existingUser.save();
      }

      // Generar tokens
      const accessToken = jwt.sign(
        { userId: existingUser._id, email: existingUser.email },
        process.env.JWT_SECRET!,
        { expiresIn: '15m' }
      );

      const refreshToken = jwt.sign(
        { userId: existingUser._id },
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

      // Redirigir al frontend
      const redirectUrl = existingUser.estado === 'activo' 
        ? `${process.env.FRONTEND_URL}/dashboard`
        : `${process.env.FRONTEND_URL}/aceptar-invitacion?email=${encodeURIComponent(existingUser.email)}`;

      res.redirect(redirectUrl);

    } catch (error) {
      console.error('Error in Google callback:', error);
      res.redirect(`${process.env.FRONTEND_URL}/login?error=server_error`);
    }
  })(req, res, next);
});

export const logout = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  res.clearCookie('accessToken');
  res.clearCookie('refreshToken');
  
  res.json({
    success: true,
    message: 'Sesión cerrada exitosamente'
  });
});

export const refreshToken = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return next(createError('Refresh token no encontrado', 401));
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET!) as { userId: string };
    const user = await User.findById(decoded.userId);

    if (!user) {
      // Limpiar cookies si el usuario ya no existe
      res.clearCookie('accessToken');
      res.clearCookie('refreshToken');
      return next(createError('Usuario no encontrado', 401));
    }

    if (user.estado !== 'activo') {
      return next(createError('Usuario no activo', 401));
    }

    const newAccessToken = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: '15m' }
    );

    res.cookie('accessToken', newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000
    });

    res.json({
      success: true,
      data: {
        accessToken: newAccessToken
      }
    });

  } catch (error) {
    return next(createError('Refresh token inválido', 401));
  }
});

export const getCurrentUser = asyncHandler(async (req: AuthRequest, res: Response, _next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'Usuario no autenticado'
    });
  }
  
  const user = await User.findById(req.user._id).select('-invitationToken -invitationExpiresAt');
  
  res.json({
    success: true,
    data: user
  });
});

export const inviteUser = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { email, rol = 'empleado' } = req.body;

  // Verificar si el usuario ya existe
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(createError('El usuario ya existe', 409));
  }

  // Generar token de invitación
  const invitationToken = generateInvitationToken();
  const invitationExpiresAt = new Date();
  invitationExpiresAt.setHours(invitationExpiresAt.getHours() + INVITATION_TOKEN_EXPIRY_HOURS);

  // Crear usuario invitado
  const newUser = new User({
    googleId: '', // Se llenará cuando haga login con Google
    nombre: '', // Se llenará cuando haga login con Google
    email,
    rol,
    estado: 'invitado',
    invitationToken,
    invitationExpiresAt
  });

  await newUser.save();

  // Enviar email de invitación
  try {
    await emailService.sendInvitationEmail(email, email.split('@')[0], invitationToken);
  } catch (emailError) {
    console.error('Error sending invitation email:', emailError);
    // No fallar si el email no se puede enviar
  }

  res.status(201).json({
    success: true,
    message: 'Invitación enviada exitosamente',
    data: {
      userId: newUser._id,
      email: newUser.email,
      rol: newUser.rol,
      estado: newUser.estado
    }
  });
});

export const acceptInvitation = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
  const { token } = req.body;

  const user = await User.findOne({
    invitationToken: token,
    invitationExpiresAt: { $gt: new Date() }
  });

  if (!user) {
    return next(createError('Token de invitación inválido o expirado', 400));
  }

  // Marcar usuario como activo
  user.estado = 'activo';
  user.invitationToken = undefined;
  user.invitationExpiresAt = undefined;
  await user.save();

  res.json({
    success: true,
    message: 'Invitación aceptada exitosamente',
    data: {
      email: user.email,
      rol: user.rol
    }
  });
});

