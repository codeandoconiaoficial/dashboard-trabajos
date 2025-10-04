import React from "react";

import { Routes, Route, Navigate } from "react-router-dom";

// Components
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import ClientesPage from "@/pages/Clientes/ClientesPage";
import DashboardPage from "@/pages/Dashboard/DashboardPage";
import TrabajosPage from "@/pages/Trabajos/TrabajosPage";
import TrabajoDetailPage from "@/pages/Trabajos/TrabajoDetailPage";
import UsuariosPage from "@/pages/Usuarios/UsuariosPage";
import AcceptInvitationPage from "@/components/Auth/AcceptInvitationPage/AcceptInvitationPage";
import LoginPage from "@/components/Auth/LoginPage/LoginPage";
import DebugAuth from "@/components/DebugAuth/DebugAuth";
import AppLayout from "@/components/Layout/AppLayout";
import TestComponent from "@/components/TestComponent";

// Pages

// Route Components

const RouteConfig: React.FC = () => {
  return (
    <Routes>
      {/* Test Route */}
      <Route path="/test" element={<TestComponent />} />

      {/* Debug Route */}
      <Route path="/debug" element={<DebugAuth />} />

      {/* Public Routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route path="/aceptar-invitacion" element={<AcceptInvitationPage />} />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AppLayout>
              <DashboardPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/trabajos/:id"
        element={
          <ProtectedRoute>
            <AppLayout>
              <TrabajoDetailPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/trabajos"
        element={
          <ProtectedRoute>
            <AppLayout>
              <TrabajosPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/clientes"
        element={
          <ProtectedRoute>
            <AppLayout>
              <ClientesPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/usuarios"
        element={
          <ProtectedRoute>
            <AppLayout>
              <UsuariosPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default RouteConfig;
