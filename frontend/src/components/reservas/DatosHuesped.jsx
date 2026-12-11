import { TextField, MenuItem } from "@mui/material";

export default function DatosHuesped({ formData, cabanas, handleChange }) {
  return (
    <>
      {/* Cabaña (ObjectId Ref) */}
      <TextField
        select
        label="Cabaña"
        name="cabana"
        value={formData.cabana}
        onChange={handleChange}
        required
        fullWidth
      >
        {/* Aquí mapearás la lista de cabañas del backend */}
        {cabanas.map((c) => (
          <MenuItem key={c._id} value={c._id}>
            {c.nombre}
          </MenuItem>
        ))}
        <MenuItem value="">Seleccionar Cabaña</MenuItem>
      </TextField>

      {/* Nombre del Huésped */}
      <TextField
        label="Nombre del Huésped"
        name="huespedNombre"
        value={formData.huespedNombre}
        onChange={handleChange}
        required
        fullWidth
      />

      {/* Cantidad de Huéspedes */}
      <TextField
        label="Cantidad de Huéspedes"
        name="cantidadHuespedes"
        type="number"
        value={formData.cantidadHuespedes}
        onChange={handleChange}
        required
        fullWidth
      />

      {/* Distribución de Camas */}
      <TextField
        label="Distribución de Camas"
        name="distribucionCamas"
        value={formData.distribucionCamas}
        onChange={handleChange}
        fullWidth
      />
    </>
  );
}
