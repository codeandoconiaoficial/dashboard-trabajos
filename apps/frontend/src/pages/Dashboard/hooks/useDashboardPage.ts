import { useAuth } from "@/hooks/useAuth";
import { useClienteStats } from "@/pages/Clientes/hooks/useClientes";
import { useTrabajoStats, useTrabajos } from "@/pages/Trabajos/hooks/useTrabajos";
import { useUserStats } from "@/pages/Usuarios/hooks/useUsuarios";

export const useDashboardPage = () => {
  const { user, isAdmin } = useAuth();

  // Stats queries
  const { data: clienteStats } = useClienteStats();
  const { data: trabajoStats } = useTrabajoStats();
  const { data: userStats } = useUserStats();

  // Trabajos de hoy
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const { 
    trabajos: trabajosHoy, 
    isLoading: trabajosHoyLoading 
  } = useTrabajos(
    1, 
    5, 
    undefined, 
    today.toISOString(), 
    tomorrow.toISOString()
  );

  return {
    user,
    isAdmin,
    clienteStats: clienteStats?.data || null,
    trabajoStats: trabajoStats?.data || null,
    userStats: userStats?.data || null,
    trabajosHoy,
    trabajosHoyLoading,
  };
};
