import React, { useState } from "react";

import { CreateClienteRequest } from "@pwa-dashboard/shared";

interface FormErrors {
  nombre?: string;
  direccion?: string;
  dni?: string;
  email?: string;
  [key: string]: string | undefined;
}

const INITIAL_FORM_DATA: CreateClienteRequest = {
  nombre: "",
  direccion: "",
  dni: "",
  email: "",
};

export const useQuickClienteForm = () => {
  const [formData, setFormData] =
    useState<CreateClienteRequest>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es requerido";
    } else if (formData.nombre.length > 100) {
      newErrors.nombre = "El nombre es muy largo (máximo 100 caracteres)";
    }

    if (!formData.direccion.trim()) {
      newErrors.direccion = "La dirección es requerida";
    } else if (formData.direccion.length > 200) {
      newErrors.direccion = "La dirección es muy larga (máximo 200 caracteres)";
    }

    if (!formData.dni.trim()) {
      newErrors.dni = "El DNI es requerido";
    } else if (formData.dni.length < 7 || formData.dni.length > 15) {
      newErrors.dni = "El DNI debe tener entre 7 y 15 caracteres";
    }

    if (!formData.email.trim()) {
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
    (field: keyof CreateClienteRequest) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));

      if (errors[field]) {
        setErrors((prev) => ({
          ...prev,
          [field]: undefined,
        }));
      }
    };

  const resetForm = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
  };

  return {
    formData,
    errors,
    validateForm,
    handleChange,
    resetForm,
  };
};
