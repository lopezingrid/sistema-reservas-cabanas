import { Box, Paper, Typography, Chip, IconButton } from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { useNavigate, useLocation } from "react-router-dom";
import dayjs from "dayjs";

export default function ReservaTarjeta({ reserva, onSeleccionarReserva }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Función para darle color a los chips de pago
  const obtenerColorPago = (estado) => {
    const estadoMin = estado?.toLowerCase();
    if (estadoMin === "pago") return { bg: "#e6f8eb", text: "#0b9668" };
    if (estadoMin === "cancelado") return { bg: "#fbeaea", text: "#dc3545" };
    return { bg: "#fff3cd", text: "#856404" }; // pendiente
  };

  const obtenerColorLimpieza = (limpieza) => {
    const limpiezaMin = limpieza?.toLowerCase();
    if (limpiezaMin === "limpio") return { bg: "#e6f8eb", text: "#0b9668" };
    return { bg: "#fff3cd", text: "#856404" }; // pendiente
  };

  const formatearFecha = (fecha) => {
    if (!fecha) return "-";
    return dayjs(fecha).format("DD/MM/YYYY");
  };

  const pagoEstilo = obtenerColorPago(reserva.estado);
  const limpiezaEstilo = obtenerColorLimpieza(reserva.limpiezaPrevia);

  return (
    <Paper
      onClick={() => onSeleccionarReserva && onSeleccionarReserva(reserva)}
      elevation={0}
      sx={{
        cursor: "pointer",
        transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
        "&:hover": {
          transform: "translateY(-3px)", // 👈 Hace que la tarjeta "sobresalga" hacia arriba
          boxShadow: "0 10px 20px rgba(0, 0, 0, 0.12)", // 👈 Sombra más pronunciada al pasar el mouse
        },
        p: 2.5,
        borderRadius: 3,
        border: "1px solid #e2e8f0",
        mb: 2,
        // "&:hover": { boxShadow: "0 4px 15px rgba(0,0,0,0.03)" },
      }}
    >
      <Box
        sx={{
          display: "grid",
          // Definimos el ancho de las columnas. Se adaptan al contenido y al espacio.
          gridTemplateColumns: {
            xs: "1fr", // En celulares se apila todo
            lg: "1.5fr 1fr 1.5fr 1.5fr 1.5fr 1fr 1fr auto", // En monitores se pone en fila
          },
          gap: 2,
          alignItems: "center",
        }}
      >
        {/* Columna Huésped */}
        <Box>
          <Typography
            variant="caption"
            sx={{ color: "#64748b", fontWeight: 700 }}
          >
            HUÉSPED
          </Typography>
          <Typography
            variant="body1"
            sx={{ fontWeight: 700, color: "#1c2434" }}
          >
            {reserva.huespedNombre}
          </Typography>
        </Box>

        {/* Columna Cabaña */}
        <Box>
          <Typography
            variant="caption"
            sx={{ color: "#64748b", fontWeight: 700 }}
          >
            CABAÑA
          </Typography>
          <Typography variant="body2" sx={{ color: "#475569" }}>
            {reserva.cabana?.nombre || "N/A"}
          </Typography>
        </Box>

        {/* Columna Cantidad */}
        <Box>
          <Typography
            variant="caption"
            sx={{ color: "#64748b", fontWeight: 700 }}
          >
            CANTIDAD DE HUÉSPEDES
          </Typography>
          <Typography
            variant="body2"
            sx={{ fontWeight: 600, color: "#1c2434" }}
          >
            {reserva.cantidadHuespedes} personas
          </Typography>
          <Typography variant="caption" sx={{ color: "#64748b" }}>
            {reserva.distribucionCamas}
          </Typography>
        </Box>

        {/* Columna Estadía */}
        <Box>
          <Typography
            variant="caption"
            sx={{ color: "#64748b", fontWeight: 700 }}
          >
            ESTADÍA
          </Typography>
          <Typography variant="body2" sx={{ color: "#475569" }}>
            {formatearFecha(reserva.fechaCheckIn)} →{" "}
            {formatearFecha(reserva.fechaCheckOut)}
          </Typography>
        </Box>

        {/* Columna Notas */}
        <Box>
          <Typography
            variant="caption"
            sx={{ color: "#64748b", fontWeight: 700 }}
          >
            NOTAS
          </Typography>
          <Typography variant="body2" sx={{ color: "#475569" }}>
            {reserva.notas || "-"}
          </Typography>
        </Box>

        {/* Columna Limpieza */}
        <Box>
          <Typography
            variant="caption"
            sx={{
              color: "#64748b",
              fontWeight: 700,
              display: "block",
              mb: 0.5,
            }}
          >
            LIMPIEZA
          </Typography>
          <Chip
            label={reserva.limpiezaPrevia || "Pendiente"}
            size="small"
            sx={{
              backgroundColor: limpiezaEstilo.bg,
              color: limpiezaEstilo.text,
              fontWeight: 600,
              fontSize: "0.75rem",
              textTransform: "capitalize",
            }}
          />
        </Box>

        {/* Columna Pago */}
        <Box>
          <Typography
            variant="caption"
            sx={{
              color: "#64748b",
              fontWeight: 700,
              display: "block",
              mb: 0.5,
            }}
          >
            PAGO
          </Typography>
          <Chip
            label={reserva.estado}
            size="small"
            sx={{
              backgroundColor: pagoEstilo.bg,
              color: pagoEstilo.text,
              fontWeight: 600,
              fontSize: "0.75rem",
              textTransform: "capitalize",
            }}
          />
        </Box>

        {/* Botón Acción */}
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <IconButton
            size="small"
            sx={{ border: "1px solid #e2e8f0", bgcolor: "#f8fafc" }}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/reservas/${reserva._id}/edit`, {
                state: { from: "/historialReservas" /*location.pathname*/ },
              });
            }}
          >
            <EditOutlinedIcon fontSize="small" sx={{ color: "#475569" }} />
          </IconButton>
        </Box>
      </Box>
    </Paper>
  );
}
