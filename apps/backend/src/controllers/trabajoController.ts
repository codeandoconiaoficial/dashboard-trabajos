import { Response, NextFunction } from 'express';
import { Trabajo, Cliente } from '../models';
import { AuthRequest } from '../middleware/auth';
import { asyncHandler, createError } from '../middleware/errorHandler';
import { localStorageService } from '../services/LocalStorageService';
import { calculatePagination, isImageFile } from '@pwa-dashboard/shared';

export const createTrabajo = asyncHandler(async (req: AuthRequest, res: Response, _next: NextFunction) => {
  const { clienteId, direccion, indicacionesPreliminares, estado, fechaTrabajo, prioridad } = req.body;

  // Verificar que el cliente existe
  const cliente = await Cliente.findById(clienteId);
  if (!cliente) {
    return res.status(404).json({
      success: false,
      error: 'Cliente no encontrado'
    });
  }

  const trabajo = new Trabajo({
    clienteId,
    direccion,
    indicacionesPreliminares,
    estado: estado || 'sin iniciar', // Valor por defecto
    fechaTrabajo: fechaTrabajo ? new Date(fechaTrabajo + 'T00:00:00') : new Date(), // Agregar hora local para evitar problemas de zona horaria
    prioridad: prioridad || 5 // Valor por defecto de prioridad media
  });

  await trabajo.save();

  // Poblar el cliente para la respuesta
  await trabajo.populate('clienteId', 'nombre dni email');

  res.status(201).json({
    success: true,
    message: 'Trabajo creado exitosamente',
    data: trabajo
  });
});

export const getTrabajos = asyncHandler(async (req: AuthRequest, res: Response, _next: NextFunction) => {
  const { page = 1, limit = 10, clienteId, fechaDesde, fechaHasta, search } = req.query;

  const query: Record<string, unknown> = {};

  // Filtros
  if (clienteId) {
    query.clienteId = clienteId;
  }

  if (fechaDesde || fechaHasta) {
    query.fechaTrabajo = {} as { $gte?: Date; $lte?: Date };
    if (fechaDesde) (query.fechaTrabajo as { $gte?: Date }).$gte = new Date(fechaDesde as string);
    if (fechaHasta) (query.fechaTrabajo as { $lte?: Date }).$lte = new Date(fechaHasta as string);
  }

  // Filtro de búsqueda
  if (search && typeof search === 'string' && search.length >= 3) {
    query.$or = [
      { direccion: { $regex: search, $options: 'i' } },
      { indicacionesPreliminares: { $regex: search, $options: 'i' } },
      { estado: { $regex: search, $options: 'i' } }
    ];
  }

  const { skip } = calculatePagination(
    Number(page),
    Number(limit),
    0
  );

  // Si hay búsqueda, usar agregación para buscar también en el nombre del cliente
  if (search && typeof search === 'string' && search.length >= 3) {
    const pipeline = [
      {
        $lookup: {
          from: 'clientes',
          localField: 'clienteId',
          foreignField: '_id',
          as: 'cliente'
        }
      },
      {
        $match: {
          $or: [
            { direccion: { $regex: search, $options: 'i' } },
            { indicacionesPreliminares: { $regex: search, $options: 'i' } },
            { estado: { $regex: search, $options: 'i' } },
            { 'cliente.nombre': { $regex: search, $options: 'i' } }
          ]
        }
      },
      {
        $addFields: {
          clienteId: { $arrayElemAt: ['$cliente', 0] }
        }
      },
      {
        $project: {
          cliente: 0
        }
      },
      { $sort: { prioridad: -1 as const, fechaTrabajo: -1 as const } },
      { $skip: skip },
      { $limit: Number(limit) }
    ];

    const trabajos = await Trabajo.aggregate(pipeline);
    const total = await Trabajo.aggregate([
      {
        $lookup: {
          from: 'clientes',
          localField: 'clienteId',
          foreignField: '_id',
          as: 'cliente'
        }
      },
      {
        $match: {
          $or: [
            { direccion: { $regex: search, $options: 'i' } },
            { indicacionesPreliminares: { $regex: search, $options: 'i' } },
            { estado: { $regex: search, $options: 'i' } },
            { 'cliente.nombre': { $regex: search, $options: 'i' } }
          ]
        }
      },
      { $count: 'total' }
    ]);

    return res.json({
      success: true,
      data: {
        trabajos,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total: total[0]?.total || 0,
          totalPages: Math.ceil((total[0]?.total || 0) / Number(limit))
        }
      }
    });
  }

  // Búsqueda normal sin agregación
  const trabajos = await Trabajo.find(query)
    .populate('clienteId', 'nombre dni email')
    .sort({ prioridad: -1, fechaTrabajo: -1 }) // Ordenar por prioridad (descendente) y luego por fecha
    .skip(skip)
    .limit(Number(limit));

  const total = await Trabajo.countDocuments(query);

  res.json({
    success: true,
    data: {
      trabajos,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit))
      }
    }
  });
});

export const getTrabajoById = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;

  const trabajo = await Trabajo.findById(id)
    .populate('clienteId', 'nombre dni email direccion')
    .populate('fotosIniciales.uploadedBy', 'nombre email');

  if (!trabajo) {
    return next(createError('Trabajo no encontrado', 404));
  }

  res.json({
    success: true,
    data: trabajo
  });
});

export const updateTrabajo = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const { direccion, indicacionesPreliminares, estado, fechaTrabajo, prioridad } = req.body;

  const trabajo = await Trabajo.findById(id);
  if (!trabajo) {
    return next(createError('Trabajo no encontrado', 404));
  }

  // Actualizar campos
  if (direccion !== undefined) trabajo.direccion = direccion;
  if (indicacionesPreliminares !== undefined) trabajo.indicacionesPreliminares = indicacionesPreliminares;
  if (estado !== undefined) trabajo.estado = estado;
  if (fechaTrabajo !== undefined) trabajo.fechaTrabajo = new Date(fechaTrabajo + 'T00:00:00');
  if (prioridad !== undefined) trabajo.prioridad = Number(prioridad); // Asegurar que sea número

  await trabajo.save();

  // Poblar el cliente para la respuesta
  await trabajo.populate('clienteId', 'nombre dni email');

  res.json({
    success: true,
    message: 'Trabajo actualizado exitosamente',
    data: trabajo
  });
});

export const deleteTrabajo = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;

  const trabajo = await Trabajo.findById(id);
  if (!trabajo) {
    return next(createError('Trabajo no encontrado', 404));
  }

  // Eliminar fotos del almacenamiento local
  try {
    await localStorageService.deleteTrabajoPhotos(trabajo._id.toString());
  } catch (error) {
    console.error('Error deleting photos from local storage:', error);
    // No fallar si no se pueden eliminar las fotos
  }

  await Trabajo.findByIdAndDelete(id);

  res.json({
    success: true,
    message: 'Trabajo eliminado exitosamente'
  });
});

export const uploadPhotos = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const files = req.files as Express.Multer.File[];

  const trabajo = await Trabajo.findById(id).populate('clienteId', 'nombre');
  if (!trabajo) {
    return next(createError('Trabajo no encontrado', 404));
  }

  const uploadedPhotos = [];

  try {
    for (const file of files) {
      // Validar tipo de archivo
      if (!isImageFile(file.mimetype)) {
        return next(createError(`Tipo de archivo no permitido: ${file.mimetype}`, 400));
      }

      // Subir a almacenamiento local
      const uploadResult = await localStorageService.uploadPhoto(
        file.buffer,
        file.originalname,
        file.mimetype,
        trabajo._id.toString()
      );

      // Crear metadata de la foto
      const fotoMetadata = {
        filename: uploadResult.filename,
        originalName: file.originalname,
        url: uploadResult.url,
        mimeType: uploadResult.mimeType,
        size: uploadResult.size,
        uploadedBy: req.user?._id || '',
        createdAt: new Date()
      };

      // Agregar al trabajo
      trabajo.fotosIniciales.push(fotoMetadata);
      uploadedPhotos.push(fotoMetadata);
      
      console.log('📸 Foto agregada al trabajo:', {
        trabajoId: trabajo._id,
        fotoMetadata,
        fotosCount: trabajo.fotosIniciales.length
      });
    }

    console.log('💾 Guardando trabajo con fotos:', {
      trabajoId: trabajo._id,
      fotosCount: trabajo.fotosIniciales.length
    });
    
    await trabajo.save();
    
    console.log('✅ Trabajo guardado exitosamente');

    res.json({
      success: true,
      message: `${uploadedPhotos.length} foto(s) subida(s) exitosamente`,
      data: uploadedPhotos
    });

  } catch (error) {
    console.error('Error uploading photos:', error);
    return next(createError('Error al subir las fotos', 500));
  }
});

export const getPhotos = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id } = req.params;

  const trabajo = await Trabajo.findById(id)
    .populate('fotosIniciales.uploadedBy', 'nombre email')
    .select('fotosIniciales');

  if (!trabajo) {
    return next(createError('Trabajo no encontrado', 404));
  }

  res.json({
    success: true,
    data: trabajo.fotosIniciales
  });
});

export const deletePhoto = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
  const { id, photoId } = req.params;

  console.log('🗑️ Intentando eliminar foto:', { id, photoId });

  const trabajo = await Trabajo.findById(id);
  if (!trabajo) {
    return next(createError('Trabajo no encontrado', 404));
  }

  console.log('📊 Trabajo encontrado:', {
    id: trabajo._id,
    fotosCount: trabajo.fotosIniciales?.length || 0,
    fotos: trabajo.fotosIniciales?.map(f => ({ _id: f._id, filename: f.filename })) || []
  });

  // Buscar la foto por su _id
  const photoIndex = trabajo.fotosIniciales.findIndex(photo => photo._id?.toString() === photoId);
  
  if (photoIndex === -1) {
    console.log('❌ Foto no encontrada:', { photoId, fotosIds: trabajo.fotosIniciales?.map(f => f._id?.toString()) });
    return next(createError('Foto no encontrada', 404));
  }

  const photo = trabajo.fotosIniciales[photoIndex];

  // Eliminar del almacenamiento local
  try {
    await localStorageService.deletePhoto(trabajo._id.toString(), photo.filename);
  } catch (error) {
    console.error('Error deleting photo from local storage:', error);
    // Continuar aunque falle la eliminación en el almacenamiento local
  }

  // Eliminar del array usando el índice encontrado
  trabajo.fotosIniciales.splice(photoIndex, 1);
  await trabajo.save();

  console.log('✅ Foto eliminada exitosamente:', { photoId, filename: photo.filename });

  res.json({
    success: true,
    message: 'Foto eliminada exitosamente'
  });
});

export const getTrabajoStats = asyncHandler(async (req: AuthRequest, res: Response, _next: NextFunction) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const totalTrabajos = await Trabajo.countDocuments();
  const trabajosHoy = await Trabajo.countDocuments({
    fechaTrabajo: { $gte: today, $lt: tomorrow }
  });
  const trabajosEsteMes = await Trabajo.countDocuments({
    fechaTrabajo: { 
      $gte: new Date(today.getFullYear(), today.getMonth(), 1),
      $lt: new Date(today.getFullYear(), today.getMonth() + 1, 1)
    }
  });

  res.json({
    success: true,
    data: {
      totalTrabajos,
      trabajosHoy,
      trabajosEsteMes
    }
  });
});

