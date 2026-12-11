import { TextField, MenuItem } from "@mui/material";

export default function DetallesAdministrativos({ formData, handleChange }) {
  return (
    <>
      {/* Estado de la Reserva (Enum) */}
      <TextField
        select
        label="Estado de Pago"
        name="estado"
        value={formData.estado}
        onChange={handleChange}
        required
        fullWidth
      >
        <MenuItem value="pendiente de pago">Pendiente de pago</MenuItem>
        <MenuItem value="pago">Pago</MenuItem>
        <MenuItem value="cancelado">Cancelado</MenuItem>
      </TextField>

      {/* Limpieza Previa (Enum) */}
      <TextField
        select
        label="Limpieza Previa"
        name="limpiezaPrevia"
        value={formData.limpiezaPrevia}
        onChange={handleChange}
        fullWidth
      >
        <MenuItem value="pendiente">Pendiente</MenuItem>
        <MenuItem value="limpio">Limpio</MenuItem>
      </TextField>

      {/* Notas / Observaciones */}
      <TextField
        label="Notas / Observaciones"
        name="notas"
        multiline
        rows={3}
        value={formData.notas}
        onChange={handleChange}
        fullWidth
      />
    </>
  );
}
