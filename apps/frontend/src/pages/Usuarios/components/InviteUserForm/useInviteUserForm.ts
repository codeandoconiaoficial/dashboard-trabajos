import React, { useState, useEffect } from "react";
import { SelectChangeEvent } from "@mui/material";

import { UserRole, InviteUserRequest } from "@pwa-dashboard/shared";

interface FormData extends InviteUserRequest {
  [key: string]: string | UserRole;
}

interface FormErrors {
  email?: string;
  rol?: string;
  [key: string]: string | undefined;
}

export const useInviteUserForm = (open: boolean) => {
  const [formData, setFormData] = useState<FormData>({
    email: "",
    rol: "empleado",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (open) {
      setFormData({ email: "", rol: "empleado" });
      setErrors({});
    }
  }, [open]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "El email no es válido";
    } else if (formData.email.length > 100) {
      newErrors.email = "El email es muy largo (máximo 100 caracteres)";
    }

    if (!formData.rol) {
      newErrors.rol = "Debe seleccionar un rol";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange =
    (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSelectChange =
    (field: keyof FormData) => (e: SelectChangeEvent<FormData[typeof field]>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value as FormData[typeof field],
      }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  return { formData, errors, validateForm, handleChange, handleSelectChange };
};
