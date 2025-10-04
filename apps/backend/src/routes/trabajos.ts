import { Router } from 'express';
import { body, param, query } from 'express-validator';
import multer from 'multer';
import {
  createTrabajo,
  getTrabajos,
  getTrabajoById,
  updateTrabajo,
  deleteTrabajo,
  uploadPhotos,
  getPhotos,
  deletePhoto,
  getTrabajoStats
} from '../controllers/trabajoController';
import { requireAuth, requireAdmin } from '../middleware/auth';
import { handleValidationErrors, validateFileUpload } from '../middleware/validation';

const router = Router();

// Configuración de multer para subida de archivos
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
    files: 10 // Máximo 10 archivos por request
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/heic'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Tipo de archivo no permitido. Solo se permiten imágenes.'));
    }
  }
});

// Todas las rutas requieren autenticación
router.use(requireAuth);

// Rutas para empleados y administradores
router.post('/', [
  body('clienteId').isMongoId().withMessage('Cliente inválido'),
  body('direccion').notEmpty().withMessage('Dirección requerida').isLength({ max: 200 }).withMessage('Dirección muy larga'),
  body('indicacionesPreliminares').optional().isLength({ max: 500 }).withMessage('Indicaciones muy largas'),
  body('estado').optional().isIn(['sin iniciar', 'en progreso', 'completado', 'cancelado']).withMessage('Estado inválido'),
  body('fechaTrabajo').optional().isISO8601().withMessage('Fecha inválida'),
  body('prioridad').optional().isInt({ min: 1, max: 10 }).withMessage('Prioridad debe ser un número entre 1 y 10')
], handleValidationErrors, createTrabajo);

router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Página inválida'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Límite inválido'),
  query('clienteId').optional().isMongoId().withMessage('Cliente inválido'),
  query('fechaDesde').optional().isISO8601().withMessage('Fecha desde inválida'),
  query('fechaHasta').optional().isISO8601().withMessage('Fecha hasta inválida'),
  query('search').optional().isLength({ min: 3, max: 100 }).withMessage('Búsqueda debe tener entre 3 y 100 caracteres')
], handleValidationErrors, getTrabajos);

router.get('/stats', getTrabajoStats);

router.get('/:id', [
  param('id').isMongoId().withMessage('ID inválido')
], handleValidationErrors, getTrabajoById);

router.patch('/:id', [
  param('id').isMongoId().withMessage('ID inválido'),
  body('direccion').optional().isLength({ max: 200 }).withMessage('Dirección muy larga'),
  body('indicacionesPreliminares').optional().isLength({ max: 500 }).withMessage('Indicaciones muy largas'),
  body('estado').optional().isIn(['sin iniciar', 'en progreso', 'completado', 'cancelado']).withMessage('Estado inválido'),
  body('fechaTrabajo').optional().isISO8601().withMessage('Fecha inválida'),
  body('prioridad').optional().isInt({ min: 1, max: 10 }).withMessage('Prioridad debe ser un número entre 1 y 10')
], handleValidationErrors, updateTrabajo);

router.delete('/:id', [
  param('id').isMongoId().withMessage('ID inválido')
], handleValidationErrors, deleteTrabajo);

// Rutas de fotos
router.post('/:id/fotos', upload.array('photos', 10), validateFileUpload, uploadPhotos);

router.get('/:id/fotos', [
  param('id').isMongoId().withMessage('ID inválido')
], handleValidationErrors, getPhotos);

router.delete('/:id/fotos/:photoId', [
  param('id').isMongoId().withMessage('ID de trabajo inválido'),
  param('photoId').notEmpty().withMessage('ID de foto requerido')
], handleValidationErrors, deletePhoto);

export default router;

