import { Trabajo } from "@pwa-dashboard/shared";

/**
 * Obtiene el nombre del cliente de un trabajo
 * @param trabajo - El objeto trabajo
 * @returns El nombre del cliente o "Cliente no especificado" si no está disponible
 */
export const getClienteNombre = (trabajo: Trabajo): string => {
  if (typeof trabajo.clienteId === "object" && trabajo.clienteId !== null && "nombre" in trabajo.clienteId) {
    return (trabajo.clienteId as { nombre: string }).nombre;
  }
  return "Cliente no especificado";
};

/**
 * Obtiene el email del cliente de un trabajo
 * @param trabajo - El objeto trabajo
 * @returns El email del cliente o null si no está disponible
 */
export const getClienteEmail = (trabajo: Trabajo): string | null => {
  if (typeof trabajo.clienteId === "object" && trabajo.clienteId !== null && "email" in trabajo.clienteId) {
    return (trabajo.clienteId as { email: string }).email;
  }
  return null;
};

/**
 * Obtiene el DNI del cliente de un trabajo
 * @param trabajo - El objeto trabajo
 * @returns El DNI del cliente o null si no está disponible
 */
export const getClienteDni = (trabajo: Trabajo): string | null => {
  if (typeof trabajo.clienteId === "object" && trabajo.clienteId !== null && "dni" in trabajo.clienteId) {
    return (trabajo.clienteId as { dni: string }).dni;
  }
  return null;
};

