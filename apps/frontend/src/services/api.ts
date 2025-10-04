import axios, { AxiosInstance } from "axios";

import { ApiMethods } from "./apiMethods";
import {
  setupRequestInterceptor,
  setupResponseInterceptor,
} from "./interceptors";
import { 
  ClienteStats, 
  TrabajoStats, 
  UserStats, 
  ClientesResponse, 
  TrabajosResponse, 
  UsersResponse,
  Cliente,
  Trabajo,
  User,
  ApiResponse
} from "@pwa-dashboard/shared";

class ApiService extends ApiMethods {
  private apiInstance: AxiosInstance;

  constructor() {
    const api = axios.create({
      baseURL:
        import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api/v1",
      withCredentials: true, // IMPORTANT: This sends cookies with requests
      headers: {
        "Content-Type": "application/json",
      },
    });

    super(api);
    this.apiInstance = api;
    this.setupInterceptors();
  }

  private setupInterceptors() {
    setupRequestInterceptor(this.apiInstance);
    setupResponseInterceptor(this.apiInstance);
  }

  // Método para obtener la instancia de axios si se necesita acceso directo
  getAxiosInstance(): AxiosInstance {
    return this.apiInstance;
  }

  // Métodos específicos para estadísticas
  async getClienteStats(): Promise<ApiResponse<ClienteStats>> {
    return this.get("/clientes/stats");
  }

  async getTrabajoStats(): Promise<ApiResponse<TrabajoStats>> {
    return this.get("/trabajos/stats");
  }

  async getUserStats(): Promise<ApiResponse<UserStats>> {
    return this.get("/users/stats");
  }

  // Métodos específicos para trabajos
  async getTrabajos(params?: Record<string, unknown>): Promise<ApiResponse<TrabajosResponse>> {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, String(value));
        }
      });
    }
    const url = queryParams.toString()
      ? `/trabajos?${queryParams.toString()}`
      : "/trabajos";
    return this.get(url);
  }

  async getTrabajoById(id: string): Promise<ApiResponse<Trabajo>> {
    return this.get(`/trabajos/${id}`);
  }

  // Métodos específicos para clientes
  async getClientes(params?: Record<string, unknown>): Promise<ApiResponse<ClientesResponse>> {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, String(value));
        }
      });
    }
    const url = queryParams.toString()
      ? `/clientes?${queryParams.toString()}`
      : "/clientes";
    return this.get(url);
  }

  async getClienteById(id: string): Promise<ApiResponse<Cliente>> {
    return this.get(`/clientes/${id}`);
  }

  // Métodos específicos para usuarios
  async getUsers(params?: Record<string, unknown>): Promise<ApiResponse<UsersResponse>> {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, String(value));
        }
      });
    }
    const url = queryParams.toString()
      ? `/users?${queryParams.toString()}`
      : "/users";
    return this.get(url);
  }

  async getUserById(id: string): Promise<ApiResponse<User>> {
    return this.get(`/users/${id}`);
  }

  // Métodos específicos para autenticación
  async acceptInvitation(token: string) {
    return this.post("/auth/accept-invitation", { token });
  }

  // Métodos CRUD para clientes
  async createCliente(data: Record<string, unknown>): Promise<ApiResponse<Cliente>> {
    return this.post("/clientes", data);
  }

  async updateCliente(id: string, data: Record<string, unknown>): Promise<ApiResponse<Cliente>> {
    return this.patch(`/clientes/${id}`, data);
  }

  async deleteCliente(id: string): Promise<ApiResponse<void>> {
    return this.delete(`/clientes/${id}`);
  }

  // Métodos CRUD para trabajos
  async createTrabajo(data: Record<string, unknown>): Promise<ApiResponse<Trabajo>> {
    return this.post("/trabajos", data);
  }

  async updateTrabajo(id: string, data: Record<string, unknown>): Promise<ApiResponse<Trabajo>> {
    return this.patch(`/trabajos/${id}`, data);
  }

  async deleteTrabajo(id: string): Promise<ApiResponse<void>> {
    return this.delete(`/trabajos/${id}`);
  }

  // Métodos para fotos de trabajos
  async uploadPhotos(trabajoId: string, files: File[], onProgress?: (progress: number) => void) {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('photos', file);
    });

    return this.post(`/trabajos/${trabajoId}/photos`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(progress);
        }
      },
    });
  }

  async getPhotos(trabajoId: string) {
    return this.get(`/trabajos/${trabajoId}/photos`);
  }

  async deletePhoto(trabajoId: string, photoId: string) {
    return this.delete(`/trabajos/${trabajoId}/photos/${photoId}`);
  }

  // Métodos CRUD para usuarios
  async updateUser(id: string, data: Record<string, unknown>): Promise<ApiResponse<User>> {
    return this.patch(`/users/${id}`, data);
  }

  async inviteUser(data: Record<string, unknown>): Promise<ApiResponse<User>> {
    return this.post("/users/invite", data);
  }

  async resendInvitation(id: string): Promise<ApiResponse<void>> {
    return this.post(`/users/${id}/resend-invitation`);
  }
}

// Instancia única del servicio API
export const apiService = new ApiService();
