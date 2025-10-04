import { Router } from 'express';
import authRoutes from './auth';
import clienteRoutes from './clientes';
import trabajoRoutes from './trabajos';
import userRoutes from './users';

const router = Router();

// Rutas de la API
router.use('/auth', authRoutes);
router.use('/clientes', clienteRoutes);
router.use('/trabajos', trabajoRoutes);
router.use('/users', userRoutes);

// Ruta de salud del servidor
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Servidor funcionando correctamente',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

export default router;

