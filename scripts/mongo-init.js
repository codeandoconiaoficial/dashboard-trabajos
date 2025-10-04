// Script de inicialización de MongoDB
// Este script se ejecuta cuando se crea la base de datos por primera vez

// Crear la base de datos
db = db.getSiblingDB('pwa_dashboard');

// Crear usuario para la aplicación
db.createUser({
  user: 'app_user',
  pwd: 'app_password',
  roles: [
    {
      role: 'readWrite',
      db: 'pwa_dashboard'
    }
  ]
});

// Crear colecciones con índices
db.createCollection('users');
db.createCollection('clientes');
db.createCollection('trabajos');

// Índices para users
db.users.createIndex({ googleId: 1 }, { unique: true });
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ invitationToken: 1 }, { sparse: true });
db.users.createIndex({ invitationExpiresAt: 1 }, { expireAfterSeconds: 0 });

// Índices para clientes
db.clientes.createIndex({ dni: 1 }, { unique: true });
db.clientes.createIndex({ nombre: 1 });

// Índices para trabajos
db.trabajos.createIndex({ clienteId: 1, fechaTrabajo: -1 });
db.trabajos.createIndex({ fechaTrabajo: -1 });

print('Base de datos inicializada correctamente');

