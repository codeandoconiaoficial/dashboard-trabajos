import React, { useState, useEffect } from "react";

import { Cliente, CreateClienteRequest } from "@pwa-dashboard/shared";

interface FormErrors {
  nombre?: string;
  direccion?: string;
  dni?: string;
  email?: string;
  [key: string]: string | undefined;
}

export const useClienteForm = (open: boolean, cliente?: Cliente | null) => {
  const [formData, setFormData] = useState<CreateClienteRequest>({
    nombre: "",
    direccion: "",
    dni: "",
    email: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (open) {
      if (cliente) {
        setFormData({
          nombre: cliente.nombre,
          direccion: cliente.direccion,
          dni: cliente.dni,
          email: cliente.email,
        });
      } else {
        setFormData({ nombre: "", direccion: "", dni: "", email: "" });
      }
      setErrors({});
    }
  }, [open, cliente]);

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
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  return { formData, errors, validateForm, handleChange };
};
