export type UserRole = 'admin' | 'empleado';
export type UserStatus = 'invitado' | 'activo';
export type TrabajoEstado = 'sin iniciar' | 'en progreso' | 'completado' | 'cancelado';

export interface User {
  _id: string;
  googleId: string;
  nombre: string;
  email: string;
  rol: UserRole;
  estado: UserStatus;
  invitationToken?: string;
  invitationExpiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Cliente {
  _id: string;
  nombre: string;
  direccion: string;
  dni: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FotoMetadata {
  _id?: string; // MongoDB ObjectId como string
  filename: string;
  originalName: string;
  url: string;
  mimeType: string;
  size: number;
  uploadedBy: string;
  createdAt: Date;
}

export interface Trabajo {
  _id: string;
  clienteId: string;
  cliente?: Cliente;
  direccion: string;
  indicacionesPreliminares?: string;
  fotosIniciales: FotoMetadata[];
  fechaTrabajo: Date;
  estado: TrabajoEstado;
  prioridad: number; // 1-10, donde 10 es la máxima prioridad
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateClienteRequest {
  nombre: string;
  direccion: string;
  dni: string;
  email: string;
  [key: string]: string;
}

export interface UpdateClienteRequest {
  nombre?: string;
  direccion?: string;
  dni?: string;
  email?: string;
  [key: string]: string | undefined;
}

export interface CreateTrabajoRequest {
  clienteId: string;
  direccion: string;
  indicacionesPreliminares?: string;
  estado?: TrabajoEstado;
  prioridad?: number;
  [key: string]: string | TrabajoEstado | number | undefined;
}

export interface UpdateTrabajoRequest {
  direccion?: string;
  indicacionesPreliminares?: string;
  estado?: TrabajoEstado;
  prioridad?: number;
  [key: string]: string | TrabajoEstado | number | undefined;
}

export interface UpdateUserRequest {
  nombre?: string;
  email?: string;
  rol?: UserRole;
  estado?: UserStatus;
  [key: string]: string | UserRole | UserStatus | undefined;
}

export interface InviteUserRequest {
  email: string;
  rol: UserRole;
  [key: string]: string | UserRole;
}

export interface AcceptInvitationRequest {
  token: string;
}

export interface LoginRequest {
  email: string;
  password?: string;
}

export interface GoogleDriveFile {
  id: string;
  name: string;
  mimeType: string;
  size: string;
  webViewLink: string;
  webContentLink: string;
  createdTime: string;
  modifiedTime: string;
}

// Tipos específicos para estadísticas
export interface ClienteStats {
  totalClientes: number;
  clientesRecientes: number;
}

export interface TrabajoStats {
  totalTrabajos: number;
  trabajosHoy: number;
  trabajosEsteMes: number;
}

export interface UserStats {
  totalUsers: number;
  activeUsers: number;
  invitedUsers: number;
  adminUsers: number;
  empleadoUsers: number;
}

// Tipos específicos para respuestas de listas paginadas
export interface ClientesResponse {
  clientes: Cliente[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface TrabajosResponse {
  trabajos: Trabajo[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface UsersResponse {
  users: User[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

