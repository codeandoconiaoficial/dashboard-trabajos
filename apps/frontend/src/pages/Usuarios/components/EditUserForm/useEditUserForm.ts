import React, { useState, useEffect } from "react";
import { SelectChangeEvent } from "@mui/material";

import { User, UserRole, UserStatus } from "@pwa-dashboard/shared";

interface FormData {
  nombre: string;
  email: string;
  rol: UserRole;
  estado: UserStatus;
  [key: string]: string | UserRole | UserStatus;
}

interface FormErrors {
  nombre?: string;
  email?: string;
  [key: string]: string | undefined;
}

export const useEditUserForm = (open: boolean, usuario: User | null) => {
  const [formData, setFormData] = useState<FormData>({
    nombre: "",
    email: "",
    rol: "empleado",
    estado: "activo",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (open && usuario) {
      setFormData({
        nombre: usuario.nombre || "",
        email: usuario.email || "",
        rol: usuario.rol || "empleado",
        estado: usuario.estado || "activo",
      });
      setErrors({});
    }
  }, [open, usuario]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.nombre?.trim()) {
      newErrors.nombre = "El nombre es requerido";
    } else if (formData.nombre.length > 100) {
      newErrors.nombre = "El nombre es muy largo (máximo 100 caracteres)";
    }

    if (!formData.email?.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "El email no es válido";
    } else if (formData.email.length > 100) {
      newErrors.email = "El email es muy largo (máximo 100 caracteres)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange =
    (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSelectChange =
    (field: keyof FormData) => (e: SelectChangeEvent<FormData[typeof field]>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value as FormData[typeof field],
      }));
    };

  return {
    formData,
    errors,
    validateForm,
    handleChange,
    handleSelectChange,
  };
};
