import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useAuthErrorHandler } from "./useAuthErrorHandler";

/**
 * Hook personalizado que envuelve useQuery con manejo automático de errores 401
 */
export const useQueryWithAuth = <TData = unknown, TError = AxiosError>(
  options: UseQueryOptions<TData, TError>
) => {
  const { handleAuthError } = useAuthErrorHandler();

  return useQuery({
    ...options,
    onError: (error: TError) => {
      // Manejar errores 401 automáticamente
      if (error instanceof AxiosError && error.response?.status === 401) {
        handleAuthError(error);
      }
      
      // Llamar al onError original si existe
      if (options.onError) {
        options.onError(error);
      }
    },
  });
};

