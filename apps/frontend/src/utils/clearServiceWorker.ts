/**
 * Utilidad para limpiar Service Workers y caché en desarrollo
 */
export const clearServiceWorker = async () => {
  if (!("serviceWorker" in navigator)) {
    console.log("Service Worker no soportado");
    return;
  }

  try {
    // Desregistrar todos los service workers
    const registrations = await navigator.serviceWorker.getRegistrations();
    for (const registration of registrations) {
      console.log("Desregistrando service worker:", registration.scope);
      await registration.unregister();
    }

    // Limpiar todos los caches
    if ("caches" in window) {
      const cacheNames = await caches.keys();
      for (const cacheName of cacheNames) {
        console.log("Eliminando cache:", cacheName);
        await caches.delete(cacheName);
      }
    }

    console.log("Service Workers y caché limpiados exitosamente");
  } catch (error) {
    console.error("Error limpiando service workers:", error);
  }
};

/**
 * Función para limpiar completamente el estado de la aplicación
 */
export const clearAppState = async () => {
  // Limpiar service workers
  await clearServiceWorker();
  
  // Limpiar localStorage
  localStorage.clear();
  
  // Limpiar sessionStorage
  sessionStorage.clear();
  
  console.log("Estado de la aplicación limpiado completamente");
};

