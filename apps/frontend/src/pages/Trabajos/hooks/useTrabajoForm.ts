import React, { useState, useEffect } from "react";
import { SelectChangeEvent } from "@mui/material";

import {
  Trabajo,
  CreateTrabajoRequest,
  UpdateTrabajoRequest,
} from "@pwa-dashboard/shared";
import dayjs, { Dayjs } from "dayjs";

export const useTrabajoForm = (
  trabajo: Trabajo | null | undefined,
  onSubmit: (data: CreateTrabajoRequest | UpdateTrabajoRequest) => void,
  open: boolean,
) => {
  const [formData, setFormData] = useState({
    clienteId: "",
    direccion: "",
    indicacionesPreliminares: "",
    fechaTrabajo: dayjs(),
    estado: "sin iniciar" as
      | "sin iniciar"
      | "en progreso"
      | "completado"
      | "cancelado",
    prioridad: 5, // Valor por defecto de prioridad media
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Resetear formulario cuando se abre/cierra
  useEffect(() => {
    if (open) {
      setFormData({
        clienteId:
          typeof trabajo?.clienteId === "string"
            ? trabajo.clienteId
            : (trabajo?.clienteId as unknown as { _id: string })?._id || "",
        direccion: trabajo?.direccion || "",
        indicacionesPreliminares: trabajo?.indicacionesPreliminares || "",
        fechaTrabajo: trabajo?.fechaTrabajo
          ? dayjs(trabajo.fechaTrabajo.toISOString().split("T")[0]) // Usar solo la parte de fecha para evitar problemas de zona horaria
          : dayjs(),
        estado: trabajo?.estado || "sin iniciar",
        prioridad: trabajo?.prioridad || 5,
      });
      setErrors({});
    }
  }, [open, trabajo]);

  const handleChange =
    (field: string) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [field]: event.target.value }));
      setErrors((prev) => ({ ...prev, [field]: "" }));
    };

  const handleSelectChange =
    (field: string) => (event: SelectChangeEvent<string>) => {
      setFormData((prev) => ({ ...prev, [field]: event.target.value }));
      setErrors((prev) => ({ ...prev, [field]: "" }));
    };

  const handleDateChange = (date: Dayjs | null) => {
    // Usar la fecha tal como viene del DatePicker sin conversión
    setFormData((prev) => ({ ...prev, fechaTrabajo: date || dayjs() }));
    setErrors((prev) => ({ ...prev, fechaTrabajo: "" }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.clienteId) newErrors.clienteId = "El cliente es requerido";
    if (!formData.direccion) newErrors.direccion = "La dirección es requerida";
    if (!formData.fechaTrabajo)
      newErrors.fechaTrabajo = "La fecha del trabajo es requerida";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (validate()) {
      // Mantener la fecha en formato local sin convertir a UTC
      // Usar startOf('day') para evitar problemas de hora
      const fechaLocal = formData.fechaTrabajo
        .startOf("day")
        .format("YYYY-MM-DD");

      onSubmit({
        clienteId: formData.clienteId,
        direccion: formData.direccion,
        indicacionesPreliminares: formData.indicacionesPreliminares,
        estado: formData.estado,
        fechaTrabajo: fechaLocal,
      } as CreateTrabajoRequest | UpdateTrabajoRequest);
    }
  };

  return {
    formData,
    errors,
    handleChange,
    handleSelectChange,
    handleDateChange,
    handleSubmit,
  };
};
