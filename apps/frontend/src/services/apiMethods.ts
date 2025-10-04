import { ApiResponse, PaginatedResponse } from "@pwa-dashboard/shared";
import { AxiosInstance, AxiosError, AxiosRequestConfig } from "axios";

export class ApiMethods {
  constructor(private api: AxiosInstance) {}

  /**
   * Maneja errores de las peticiones de forma consistente
   */
  private handleError(error: unknown, url: string, method: string): never {
    if (error instanceof AxiosError) {
      const errorMessage =
        error.response?.data?.error || error.message || "Error desconocido";
      console.error(`[API Error] ${method} ${url}:`, errorMessage);
      throw new Error(errorMessage);
    }
    console.error(`[API Error] ${method} ${url}:`, error);
    throw error;
  }

  // GET request
  async get<T = unknown>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.get(url, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, "GET");
    }
  }

  // POST request
  async post<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.post(url, data, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, "POST");
    }
  }

  // PUT request
  async put<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.put(url, data, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, "PUT");
    }
  }

  // PATCH request
  async patch<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.patch(url, data, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, "PATCH");
    }
  }

  // DELETE request
  async delete<T = unknown>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    try {
      const response = await this.api.delete(url, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, "DELETE");
    }
  }

  // GET request for paginated data
  async getPaginated<T = unknown>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<PaginatedResponse<T>> {
    try {
      const response = await this.api.get(url, config);
      return response.data;
    } catch (error) {
      this.handleError(error, url, "GET (Paginated)");
    }
  }
}
