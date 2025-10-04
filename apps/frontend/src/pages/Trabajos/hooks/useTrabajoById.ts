import { useQueryWithAuth } from "@/hooks/useQueryWithAuth";
import { Trabajo } from "@pwa-dashboard/shared";
import { apiService } from "@/services/api";

export const useTrabajoById = (id: string) => {
  const {
    data: response,
    isLoading,
    error,
  } = useQueryWithAuth({
    queryKey: ["trabajo", id],
    queryFn: async (): Promise<Trabajo> => {
      const response = await apiService.get<Trabajo>(`/trabajos/${id}`);
      return response.data!;
    },
    enabled: !!id,
    retry: false,
  });

  return {
    trabajo: response || null,
    isLoading,
    error: error as Error | null,
  };
};
