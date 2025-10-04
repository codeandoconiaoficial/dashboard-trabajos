import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import path from 'path';

// Cargar variables de entorno
dotenv.config();

// Importar configuración
import connectDB from './config/database';
import passport from './config/passport';

// Importar rutas
import apiRoutes from './routes';
import photosRoutes from './routes/photos';

// Importar middlewares
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { serveStaticFiles } from './middleware/staticFiles';

// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Conectar a la base de datos
connectDB();

// Middlewares de seguridad
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:", "http://localhost:4000"],
    },
  },
  crossOriginResourcePolicy: { policy: "cross-origin" },
  crossOriginEmbedderPolicy: false,
}));

// Configuración de CORS
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
    'http://localhost:5174',
    process.env.CORS_ORIGIN,
    process.env.FRONTEND_URL
  ].filter((origin): origin is string => typeof origin === 'string' && origin.length > 0),
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};
app.use(cors(corsOptions));

// Servir archivos estáticos (fotos de trabajos)
app.use('/public', serveStaticFiles);

// Ruta específica para fotos con autenticación
app.use('/api/v1/photos', photosRoutes);

// Ruta directa para imágenes sin middlewares adicionales
app.get('/images/:trabajoId/:filename', (req, res) => {
  const { trabajoId, filename } = req.params;
  const filePath = path.join(process.cwd(), 'public', trabajoId, filename);
  
  // Headers de CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  // Determinar tipo de contenido
  const ext = path.extname(filename).toLowerCase();
  let contentType = 'application/octet-stream';
  
  switch (ext) {
    case '.jpg':
    case '.jpeg':
      contentType = 'image/jpeg';
      break;
    case '.png':
      contentType = 'image/png';
      break;
    case '.gif':
      contentType = 'image/gif';
      break;
    case '.webp':
      contentType = 'image/webp';
      break;
    case '.heic':
      contentType = 'image/heic';
      break;
  }
  
  res.setHeader('Content-Type', contentType);
  res.setHeader('Cache-Control', 'public, max-age=3600');
  
  // Servir archivo
  res.sendFile(filePath, (err) => {
    if (err) {
      res.status(404).json({ error: 'Imagen no encontrada' });
    }
  });
});

// Middlewares básicos
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Configuración de sesión para Passport
app.use(session({
  secret: process.env.JWT_SECRET || 'fallback-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 horas
  }
}));

// Inicializar Passport
app.use(passport.initialize());
app.use(passport.session());

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP por ventana
  message: {
    success: false,
    error: 'Demasiadas solicitudes desde esta IP, intenta de nuevo más tarde'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate limiting más estricto para auth
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: process.env.NODE_ENV === 'development' ? 1000 : 5, // Muy permisivo en desarrollo
  message: {
    success: false,
    error: 'Demasiados intentos de autenticación, intenta de nuevo más tarde'
  },
  skip: (_req) => {
    // En desarrollo, saltar rate limiting completamente
    if (process.env.NODE_ENV === 'development') {
      return true;
    }
    return false;
  }
});

app.use('/api/v1/auth', authLimiter);
app.use('/api/v1', limiter);

// Rutas de la API
app.use('/api/v1', apiRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'PWA Dashboard API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Middleware de manejo de errores
app.use(notFoundHandler);
app.use(errorHandler);

// Manejo de errores no capturados
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Iniciar servidor
app.listen(PORT, async () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📱 Frontend URL: ${process.env.FRONTEND_URL}`);
  console.log(`🌍 Entorno: ${process.env.NODE_ENV || 'development'}`);
  
  // Verificar servicio de email
  try {
    const { emailService } = await import('./services/EmailService');
    console.log('📧 Verificando servicio de email...');
    const emailConnected = await emailService.verifyConnection();
    if (emailConnected) {
      console.log('✅ Servicio de email funcionando correctamente');
    } else {
      console.log('⚠️  Servicio de email no disponible - los emails no se enviarán');
    }
  } catch (error) {
    console.error('❌ Error verificando servicio de email:', error);
  }
});

export default app;

