import { Response, NextFunction } from 'express';
import { User } from '../models';
import { AuthRequest } from '../middleware/auth';
import { asyncHandler, createError } from '../middleware/errorHandler';
import { emailService } from '../services/EmailService';
import { generateInvitationToken, INVITATION_TOKEN_EXPIRY_HOURS } from '@pwa-dashboard/shared';

export const getUsers = asyncHandler(async (req: AuthRequest, res: Response, _next: NextFunction) => {
  const { page = 1, limit = 10, rol, estado } = req.query;

  const query: Record<string, unknown> = {};

  if (rol) {
    query.rol = rol;
  }

  if (estado) {
    query.estado = estado;
  }

  const skip = (Number(page) - 1) * Number(limit);

  const users = await User.find(query)
    .select('-invitationToken -invitationExpiresAt')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit));

  const total = await User.countDocuments(query);

  res.json({
    success: true,
    data: {
      users,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit))
      }
    }
  });
});

export const getUserById = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;

  const user = await User.findById(id).select('-invitationToken -invitationExpiresAt');
  if (!user) {
    return next(createError('Usuario no encontrado', 404));
  }

  res.json({
    success: true,
    data: user
  });
});

export const updateUser = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const { rol, estado } = req.body;

  const user = await User.findById(id);
  if (!user) {
    return next(createError('Usuario no encontrado', 404));
  }

  // Solo permitir cambios de rol y estado
  if (rol !== undefined) {
    user.rol = rol;
  }

  if (estado !== undefined) {
    user.estado = estado;
  }

  await user.save();

  res.json({
    success: true,
    message: 'Usuario actualizado exitosamente',
    data: user
  });
});

export const resendInvitation = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;

  const user = await User.findById(id);
  if (!user) {
    return next(createError('Usuario no encontrado', 404));
  }

  if (user.estado !== 'invitado') {
    return next(createError('El usuario ya está activo', 400));
  }

  // Generar nuevo token de invitación
  const invitationToken = generateInvitationToken();
  const invitationExpiresAt = new Date();
  invitationExpiresAt.setHours(invitationExpiresAt.getHours() + INVITATION_TOKEN_EXPIRY_HOURS);

  user.invitationToken = invitationToken;
  user.invitationExpiresAt = invitationExpiresAt;
  await user.save();

  // Enviar email de invitación
  try {
    await emailService.sendInvitationEmail(user.email, user.nombre || user.email.split('@')[0], invitationToken);
  } catch (emailError) {
    console.error('Error sending invitation email:', emailError);
    return next(createError('Error al enviar el email de invitación', 500));
  }

  res.json({
    success: true,
    message: 'Invitación reenviada exitosamente'
  });
});

export const getUserStats = asyncHandler(async (req: AuthRequest, res: Response, _next: NextFunction) => {
  const totalUsers = await User.countDocuments();
  const activeUsers = await User.countDocuments({ estado: 'activo' });
  const invitedUsers = await User.countDocuments({ estado: 'invitado' });
  const adminUsers = await User.countDocuments({ rol: 'admin' });
  const empleadoUsers = await User.countDocuments({ rol: 'empleado' });

  res.json({
    success: true,
    data: {
      totalUsers,
      activeUsers,
      invitedUsers,
      adminUsers,
      empleadoUsers
    }
  });
});

export const inviteUser = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { email, rol } = req.body;

  // Verificar si el usuario ya existe
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(createError('Ya existe un usuario con este email', 409));
  }

  // Generar token de invitación
  const invitationToken = generateInvitationToken();
  const invitationExpiresAt = new Date();
  invitationExpiresAt.setHours(invitationExpiresAt.getHours() + INVITATION_TOKEN_EXPIRY_HOURS);

  // Crear usuario invitado
  const newUser = new User({
    email,
    rol,
    estado: 'invitado',
    invitationToken,
    invitationExpiresAt
  });

  await newUser.save();

  // Enviar email de invitación
  try {
    await emailService.sendInvitationEmail(email, invitationToken, rol);
  } catch (error) {
    console.error('Error enviando email de invitación:', error);
    // No fallar la creación del usuario si el email falla
  }

  res.status(201).json({
    success: true,
    message: 'Invitación enviada exitosamente',
    data: {
      _id: newUser._id,
      email: newUser.email,
      rol: newUser.rol,
      estado: newUser.estado,
      createdAt: newUser.createdAt
    }
  });
});

