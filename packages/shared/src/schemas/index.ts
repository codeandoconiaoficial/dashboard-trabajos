import { z } from 'zod';

// User schemas
export const UserRoleSchema = z.enum(['admin', 'empleado']);
export const UserStatusSchema = z.enum(['invitado', 'activo']);

export const CreateClienteSchema = z.object({
  nombre: z.string().min(1, 'El nombre es requerido').max(100, 'El nombre es muy largo'),
  direccion: z.string().min(1, 'La dirección es requerida').max(200, 'La dirección es muy larga'),
  dni: z.string().min(7, 'DNI inválido').max(15, 'DNI inválido'),
  email: z.string().email('Email inválido').max(100, 'Email muy largo')
});

export const UpdateClienteSchema = CreateClienteSchema.partial();

export const CreateTrabajoSchema = z.object({
  clienteId: z.string().min(1, 'Cliente es requerido'),
  direccion: z.string().min(1, 'La dirección es requerida').max(200, 'La dirección es muy larga'),
  indicacionesPreliminares: z.string().max(500, 'Las indicaciones son muy largas').optional()
});

export const UpdateTrabajoSchema = CreateTrabajoSchema.partial().omit({ clienteId: true });

export const InviteUserSchema = z.object({
  email: z.string().email('Email inválido'),
  rol: UserRoleSchema.default('empleado')
});

export const AcceptInvitationSchema = z.object({
  token: z.string().min(1, 'Token requerido')
});

export const LoginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().optional()
});

// Query schemas
export const PaginationSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10)
});

export const ClienteQuerySchema = PaginationSchema.extend({
  search: z.string().optional(),
  dni: z.string().optional()
});

export const TrabajoQuerySchema = PaginationSchema.extend({
  clienteId: z.string().optional(),
  fechaDesde: z.string().datetime().optional(),
  fechaHasta: z.string().datetime().optional()
});

// File upload schemas
export const FileUploadSchema = z.object({
  fieldname: z.string(),
  originalname: z.string(),
  encoding: z.string(),
  mimetype: z.string(),
  size: z.number().max(10 * 1024 * 1024, 'Archivo muy grande (máximo 10MB)'),
  buffer: z.instanceof(Buffer)
});

export const FotoMetadataSchema = z.object({
  driveFileId: z.string(),
  driveWebViewLink: z.string().url(),
  webContentLink: z.string().url(),
  mimeType: z.string(),
  size: z.number(),
  uploadedBy: z.string(),
  createdAt: z.date()
});

// Response schemas
export const ApiResponseSchema = z.object({
  success: z.boolean(),
  data: z.any().optional(),
  message: z.string().optional(),
  error: z.string().optional()
});

export const PaginatedResponseSchema = z.object({
  data: z.array(z.any()),
  total: z.number(),
  page: z.number(),
  limit: z.number(),
  totalPages: z.number()
});

// Type exports
export type CreateClienteInput = z.infer<typeof CreateClienteSchema>;
export type UpdateClienteInput = z.infer<typeof UpdateClienteSchema>;
export type CreateTrabajoInput = z.infer<typeof CreateTrabajoSchema>;
export type UpdateTrabajoInput = z.infer<typeof UpdateTrabajoSchema>;
export type InviteUserInput = z.infer<typeof InviteUserSchema>;
export type AcceptInvitationInput = z.infer<typeof AcceptInvitationSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type ClienteQueryInput = z.infer<typeof ClienteQuerySchema>;
export type TrabajoQueryInput = z.infer<typeof TrabajoQuerySchema>;
export type FileUploadInput = z.infer<typeof FileUploadSchema>;
export type FotoMetadataInput = z.infer<typeof FotoMetadataSchema>;
