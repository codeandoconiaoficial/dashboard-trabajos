import { Router } from 'express';
import { body, param, query } from 'express-validator';
import {
  createCliente,
  getClientes,
  getClienteById,
  updateCliente,
  deleteCliente,
  getClienteStats
} from '../controllers/clienteController';
import { requireAuth, requireAdmin } from '../middleware/auth';
import { handleValidationErrors } from '../middleware/validation';

const router = Router();

// Todas las rutas requieren autenticación
router.use(requireAuth);

// Rutas para empleados y administradores
router.post('/', [
  body('nombre').notEmpty().withMessage('Nombre requerido').isLength({ max: 100 }).withMessage('Nombre muy largo'),
  body('direccion').notEmpty().withMessage('Dirección requerida').isLength({ max: 200 }).withMessage('Dirección muy larga'),
  body('dni').notEmpty().withMessage('DNI requerido').isLength({ min: 7, max: 15 }).withMessage('DNI inválido'),
  body('email').isEmail().withMessage('Email inválido').isLength({ max: 100 }).withMessage('Email muy largo')
], handleValidationErrors, createCliente);

router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Página inválida'),
  query('limit').optional().isInt({ min: 1, max: 1000 }).withMessage('Límite inválido'),
  query('search').optional().isLength({ max: 100 }).withMessage('Búsqueda muy larga'),
  query('dni').optional().isLength({ max: 15 }).withMessage('DNI inválido')
], handleValidationErrors, getClientes);

router.get('/stats', getClienteStats);

router.get('/:id', [
  param('id').isMongoId().withMessage('ID inválido')
], handleValidationErrors, getClienteById);

router.patch('/:id', [
  param('id').isMongoId().withMessage('ID inválido'),
  body('nombre').optional().isLength({ max: 100 }).withMessage('Nombre muy largo'),
  body('direccion').optional().isLength({ max: 200 }).withMessage('Dirección muy larga'),
  body('dni').optional().isLength({ min: 7, max: 15 }).withMessage('DNI inválido'),
  body('email').optional().isEmail().withMessage('Email inválido').isLength({ max: 100 }).withMessage('Email muy largo')
], handleValidationErrors, updateCliente);

router.delete('/:id', [
  param('id').isMongoId().withMessage('ID inválido')
], handleValidationErrors, deleteCliente);

export default router;

