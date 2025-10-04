import { Router } from 'express';
import { param, query, body } from 'express-validator';
import {
  getUsers,
  getUserById,
  updateUser,
  resendInvitation,
  getUserStats,
  inviteUser
} from '../controllers/userController';
import { requireAuth, requireAdmin } from '../middleware/auth';
import { handleValidationErrors } from '../middleware/validation';

const router = Router();

// Todas las rutas requieren autenticación
router.use(requireAuth);

router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Página inválida'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Límite inválido'),
  query('rol').optional().isIn(['admin', 'empleado']).withMessage('Rol inválido'),
  query('estado').optional().isIn(['invitado', 'activo']).withMessage('Estado inválido')
], handleValidationErrors, getUsers);

router.get('/stats', getUserStats);

router.post('/invite', [
  body('email').isEmail().withMessage('Email inválido'),
  body('rol').isIn(['admin', 'empleado']).withMessage('Rol inválido')
], handleValidationErrors, inviteUser);

router.get('/:id', [
  param('id').isMongoId().withMessage('ID inválido')
], handleValidationErrors, getUserById);

router.patch('/:id', [
  param('id').isMongoId().withMessage('ID inválido'),
  body('rol').optional().isIn(['admin', 'empleado']).withMessage('Rol inválido'),
  body('estado').optional().isIn(['invitado', 'activo']).withMessage('Estado inválido')
], handleValidationErrors, updateUser);

router.post('/:id/resend-invitation', [
  param('id').isMongoId().withMessage('ID inválido')
], handleValidationErrors, resendInvitation);

export default router;

