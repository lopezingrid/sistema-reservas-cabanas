import { Box, Typography } from "@mui/material";
import CabanaTarjeta from "./CabanaTarjeta";

export default function ListaCabanas({ cabanas, eliminarCabana }) {
  if (cabanas.length === 0) {
    return (
      <Typography sx={{ mt: 4 }}>
        No hay cabañas registradas en el sistema.
      </Typography>
    );
  }

  const cabanasOrdenadas = [...cabanas].sort((a, b) =>
    a.nombre.localeCompare(b.nombre),
  );

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: 4,
        mt: 4,
      }}
    >
      {cabanasOrdenadas.map((c) => (
        <CabanaTarjeta key={c._id} cabana={c} eliminarCabana={eliminarCabana} />
      ))}
    </Box>
  );
}
