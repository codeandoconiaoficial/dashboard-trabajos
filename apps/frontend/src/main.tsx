import React from "react";

import ReactDOM from "react-dom/client";

import App from "./App.tsx";

// Register service worker for PWA (solo en producción)
if ("serviceWorker" in navigator) {
  if (import.meta.env.PROD) {
    // En producción, registrar el service worker
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          console.warn("SW registered: ", registration);
        })
        .catch((registrationError) => {
          console.error("SW registration failed: ", registrationError);
        });
    });
  } else {
    // En desarrollo, desregistrar cualquier service worker existente
    window.addEventListener("load", async () => {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (const registration of registrations) {
          console.log("Desregistrando service worker en desarrollo:", registration);
          await registration.unregister();
        }
        console.log("Service workers desregistrados para desarrollo");
      } catch (error) {
        console.log("No hay service workers para desregistrar:", error);
      }
    });
  }
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
