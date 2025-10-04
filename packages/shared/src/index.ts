// Types
export * from './types';

// Schemas
export * from './schemas';

// Utils
export * from './utils';

// Constants
export const API_VERSION = 'v1';
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/heic'];
export const INVITATION_TOKEN_EXPIRY_HOURS = 72;
export const JWT_EXPIRES_IN = '15m';
export const REFRESH_TOKEN_EXPIRES_IN = '7d';

export const ROLES = {
  ADMIN: 'admin',
  EMPLEADO: 'empleado'
} as const;

export const USER_STATUS = {
  INVITADO: 'invitado',
  ACTIVO: 'activo'
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500
} as const;

