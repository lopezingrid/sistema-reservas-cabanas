import { Box, Typography } from "@mui/material";
import ReservaTarjeta from "./ReservaTarjeta";

export default function ListaReservas({ reservas, onSeleccionarReserva }) {
  if (!reservas || reservas.length === 0) {
    return (
      <Typography sx={{ mt: 4, textAlign: "center", color: "#64748b" }}>
        No hay reservas para mostrar.
      </Typography>
    );
  }

  return (
    <Box sx={{ mt: 4 }}>
      {reservas.map((r) => (
        <ReservaTarjeta
          key={r._id || r.id}
          reserva={r}
          onSeleccionarReserva={onSeleccionarReserva}
        />
      ))}
    </Box>
  );
}
