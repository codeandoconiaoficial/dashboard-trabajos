import { Response, NextFunction } from 'express';
import { Cliente } from '../models';
import { AuthRequest } from '../middleware/auth';
import { asyncHandler, createError } from '../middleware/errorHandler';
import { calculatePagination } from '@pwa-dashboard/shared';

export const createCliente = asyncHandler(async (req: AuthRequest, res: Response, _next: NextFunction) => {
  const { nombre, direccion, dni, email } = req.body;

  // Verificar si ya existe un cliente con el mismo DNI
  const existingCliente = await Cliente.findOne({ dni });
  if (existingCliente) {
    return res.status(409).json({
      success: false,
      error: 'Ya existe un cliente con este DNI'
    });
  }

  const cliente = new Cliente({
    nombre,
    direccion,
    dni,
    email
  });

  await cliente.save();

  res.status(201).json({
    success: true,
    message: 'Cliente creado exitosamente',
    data: cliente
  });
});

export const getClientes = asyncHandler(async (req: AuthRequest, res: Response, _next: NextFunction) => {
  const { page = 1, limit = 10, search, dni } = req.query;

  const query: Record<string, unknown> = {};

  // Filtros de búsqueda
  if (search) {
    query.$or = [
      { nombre: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } }
    ];
  }

  if (dni) {
    query.dni = { $regex: dni, $options: 'i' };
  }

  const { skip } = calculatePagination(
    Number(page),
    Number(limit),
    0
  );

  const clientes = await Cliente.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit));

  const total = await Cliente.countDocuments(query);

  res.json({
    success: true,
    data: {
      clientes,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit))
      }
    }
  });
});

export const getClienteById = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;

  const cliente = await Cliente.findById(id);
  if (!cliente) {
    return next(createError('Cliente no encontrado', 404));
  }

  res.json({
    success: true,
    data: cliente
  });
});

export const updateCliente = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const { nombre, direccion, dni, email } = req.body;

  const cliente = await Cliente.findById(id);
  if (!cliente) {
    return next(createError('Cliente no encontrado', 404));
  }

  // Verificar si el DNI ya existe en otro cliente
  if (dni && dni !== cliente.dni) {
    const existingCliente = await Cliente.findOne({ dni, _id: { $ne: id } });
    if (existingCliente) {
      return next(createError('Ya existe un cliente con este DNI', 409));
    }
  }

  // Actualizar campos
  if (nombre !== undefined) cliente.nombre = nombre;
  if (direccion !== undefined) cliente.direccion = direccion;
  if (dni !== undefined) cliente.dni = dni;
  if (email !== undefined) cliente.email = email;

  await cliente.save();

  res.json({
    success: true,
    message: 'Cliente actualizado exitosamente',
    data: cliente
  });
});

export const deleteCliente = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;

  const cliente = await Cliente.findById(id);
  if (!cliente) {
    return next(createError('Cliente no encontrado', 404));
  }

  // Verificar si tiene trabajos asociados
  const { Trabajo } = await import('../models/Trabajo');
  const trabajosCount = await Trabajo.countDocuments({ clienteId: id });
  if (trabajosCount > 0) {
    return next(createError('No se puede eliminar el cliente porque tiene trabajos asociados', 409));
  }

  await Cliente.findByIdAndDelete(id);

  res.json({
    success: true,
    message: 'Cliente eliminado exitosamente'
  });
});

export const getClienteStats = asyncHandler(async (req: AuthRequest, res: Response, _next: NextFunction) => {
  const totalClientes = await Cliente.countDocuments();
  const clientesRecientes = await Cliente.countDocuments({
    createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } // Últimos 30 días
  });

  res.json({
    success: true,
    data: {
      totalClientes,
      clientesRecientes
    }
  });
});

