import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useAuthErrorHandler } from "./useAuthErrorHandler";

/**
 * Hook personalizado que envuelve useMutation con manejo automático de errores 401
 */
export const useMutationWithAuth = <TData = unknown, TError = AxiosError, TVariables = void>(
  options: UseMutationOptions<TData, TError, TVariables>
) => {
  const { handleAuthError } = useAuthErrorHandler();

  return useMutation({
    ...options,
    onError: (error: TError, variables: TVariables, context: unknown) => {
      // Manejar errores 401 automáticamente
      if (error instanceof AxiosError && error.response?.status === 401) {
        handleAuthError(error);
      }
      
      // Llamar al onError original si existe
      if (options.onError) {
        options.onError(error, variables, context);
      }
    },
  });
};
