import {
  Box,
  Typography,
  Button,
  IconButton,
  Stack,
  Dialog,
  DialogContent,
  Chip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";

import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

export default function ModalReserva({
  reservaSeleccionada,
  setReservaSeleccionada,
  setReservas,
  location,
}) {
  const navigate = useNavigate();
  const handleCerrarModal = () => setReservaSeleccionada(null);

  // --- PARSER DE FECHAS SEGURO ---
  const parsearFecha = (val) => {
    if (!val) return null;
    if (dayjs.isDayjs(val)) return val;
    if (val instanceof Date) return dayjs(val);

    if (typeof val === "string") {
      const str = val.trim();
      // Si viene formateada como "DD/MM/YYYY" (ej: "14/08/2026")
      if (str.includes("/")) {
        const partes = str.split("/");
        if (partes.length === 3) {
          const [dia, mes, anio] = partes;
          return dayjs(
            `${anio}-${mes.padStart(2, "0")}-${dia.padStart(2, "0")}`,
          );
        }
      }
      // Si viene como ISO o YYYY-MM-DD
      if (str.includes("-")) {
        const soloFecha = str.split("T")[0];
        return dayjs(soloFecha);
      }
    }

    return dayjs(val);
  };

  const obtenerFechaCheckIn = (r) => {
    const fecha = r.extendedProps?.fechaCheckIn || r.fechaCheckIn || r.start;
    return parsearFecha(fecha);
  };

  const obtenerFechaCheckOut = (r) => {
    const fecha = r.extendedProps?.fechaCheckOut || r.fechaCheckOut;
    if (fecha) {
      return parsearFecha(fecha);
    }
    // Si no viene fechaCheckOut y sólo está 'r.end' (+1 día visual de FullCalendar)
    if (r.end) {
      return parsearFecha(r.end).subtract(1, "day");
    }
    return null;
  };

  const handleReactivar24h = async () => {
    if (!reservaSeleccionada) return;

    let nuevaFechaLimite = dayjs(new Date())
      .add(24, "hour")
      .toDate()
      .toISOString();

    const fIn = obtenerFechaCheckIn(reservaSeleccionada);
    const fOut = obtenerFechaCheckOut(reservaSeleccionada);

    const datosAEnviar = {
      cabana: reservaSeleccionada.cabana || reservaSeleccionada.cabanaId,
      huespedNombre: reservaSeleccionada.huespedNombre,
      cantidadHuespedes: reservaSeleccionada.cantidadHuespedes,
      distribucionCamas: reservaSeleccionada.distribucionCamas,
      fechaCheckIn: fIn ? fIn.format("YYYY-MM-DD") : null,
      fechaCheckOut: fOut ? fOut.format("YYYY-MM-DD") : null,
      estado: "pendiente de pago",
      limpiezaPrevia: reservaSeleccionada.limpiezaPrevia,
      notas: reservaSeleccionada.notas,
      fechaLimitePago: nuevaFechaLimite,
    };

    try {
      const idReserva = reservaSeleccionada._id || reservaSeleccionada.id;
      const respuesta = await fetch(`/reservas/${idReserva}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reserva: datosAEnviar }),
      });

      if (respuesta.ok) {
        setReservas((prev) =>
          prev.map((r) =>
            (r._id || r.id) === idReserva
              ? {
                  ...r,
                  backgroundColor: "#fd7e14",
                  extendedProps: {
                    ...r.extendedProps,
                    fechaLimitePago: nuevaFechaLimite,
                    estado: "pendiente de pago",
                  },
                }
              : r,
          ),
        );
        setReservaSeleccionada((prev) => ({
          ...prev,
          fechaLimitePago: nuevaFechaLimite,
          estado: "pendiente de pago",
        }));
      } else {
        const errorData = await respuesta.json();
        console.error("Error del servidor:", errorData);
      }
      setTimeout(() => {
        handleCerrarModal();
      }, 300);
    } catch (error) {
      console.error("Error al extender el plazo: ", error);
    }
  };

  const handleOcultarReserva = async () => {
    if (!reservaSeleccionada) return;

    const fIn = obtenerFechaCheckIn(reservaSeleccionada);
    const fOut = obtenerFechaCheckOut(reservaSeleccionada);

    const datosAEnviar = {
      cabana: reservaSeleccionada.cabana || reservaSeleccionada.cabanaId,
      huespedNombre: reservaSeleccionada.huespedNombre,
      cantidadHuespedes: reservaSeleccionada.cantidadHuespedes,
      distribucionCamas: reservaSeleccionada.distribucionCamas,
      fechaCheckIn: fIn ? fIn.format("YYYY-MM-DD") : null,
      fechaCheckOut: fOut ? fOut.format("YYYY-MM-DD") : null,
      estado: reservaSeleccionada.estado,
      limpiezaPrevia: reservaSeleccionada.limpiezaPrevia,
      notas: reservaSeleccionada.notas,
      fechaLimitePago: reservaSeleccionada.fechaLimitePago,
      ocultoEnCalendario: true,
    };

    try {
      const idReserva = reservaSeleccionada._id || reservaSeleccionada.id;
      const respuesta = await fetch(`/reservas/${idReserva}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reserva: datosAEnviar }),
      });

      if (respuesta.ok) {
        setReservas((prev) =>
          prev.filter((r) => (r._id || r.id) !== idReserva),
        );
        handleCerrarModal();
      } else {
        const errorData = await respuesta.json();
        console.error("Error del servidor:", errorData);
      }
    } catch (error) {
      console.error("Error al ocultar reserva del calendario: ", error);
    }
  };

  const fechaCheckInObj = reservaSeleccionada
    ? obtenerFechaCheckIn(reservaSeleccionada)
    : null;
  const fechaCheckOutObj = reservaSeleccionada
    ? obtenerFechaCheckOut(reservaSeleccionada)
    : null;

  return (
    <>
      <Dialog
        open={Boolean(reservaSeleccionada)}
        onClose={handleCerrarModal}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: 6,
              p: 3,
              position: "relative",
            },
          },
        }}
      >
        {reservaSeleccionada && (
          <>
            <IconButton
              onClick={handleCerrarModal}
              sx={{
                position: "absolute",
                right: 20,
                top: 20,
                color: "#64748b",
              }}
            >
              <CloseIcon />
            </IconButton>

            <DialogContent sx={{ p: 2 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  mb: 3,
                }}
              >
                <HomeOutlinedIcon
                  sx={{ fontSize: 40, color: "#475569", mb: 1 }}
                />
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    textAlign: "center",
                    color: "#1e293b",
                  }}
                >
                  {reservaSeleccionada.cabanaNombre || "Cabaña"} -{" "}
                  {reservaSeleccionada.huespedNombre}
                </Typography>
              </Box>

              <Stack spacing={1.5} sx={{ mb: 3 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600, color: "#1e293b" }}
                  >
                    Check-in:
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#475569" }}>
                    {fechaCheckInObj
                      ? fechaCheckInObj.format("D [de] MMMM [de] YYYY")
                      : "-"}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600, color: "#1e293b" }}
                  >
                    Check-out:
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#475569" }}>
                    {fechaCheckOutObj
                      ? fechaCheckOutObj.format("D [de] MMMM [de] YYYY")
                      : "-"}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600, color: "#1e293b" }}
                  >
                    Huéspedes:
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#475569" }}>
                    {reservaSeleccionada.cantidadHuespedes || 1}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600, color: "#1e293b" }}
                  >
                    Camas:
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#475569" }}>
                    {reservaSeleccionada.distribucionCamas || "No especificada"}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600, color: "#1e293b" }}
                  >
                    Estado de pago
                  </Typography>
                  <Chip
                    label={reservaSeleccionada.estado || "Pendiente"}
                    size="small"
                    sx={{
                      bgcolor:
                        reservaSeleccionada.estado === "pago"
                          ? "#dcfce7"
                          : reservaSeleccionada.estado === "cancelado"
                            ? "#fee2e2"
                            : "#fef3c7",
                      color:
                        reservaSeleccionada.estado === "pago"
                          ? "#166534"
                          : reservaSeleccionada.estado === "cancelado"
                            ? "#991b1b"
                            : "#92400e",
                      fontWeight: 600,
                      textTransform: "capitalize",
                      borderRadius: 10,
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600, color: "#1e293b" }}
                  >
                    Limpieza previa
                  </Typography>
                  <Chip
                    label={reservaSeleccionada.limpiezaPrevia || "Pendiente"}
                    size="small"
                    sx={{
                      bgcolor: "#fef3c7",
                      color: "#92400e",
                      fontWeight: 600,
                      textTransform: "capitalize",
                      borderRadius: 10,
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600, color: "#1e293b" }}
                  >
                    Fecha Límite de Pago
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#475569" }}>
                    {reservaSeleccionada.fechaLimitePago
                      ? dayjs(reservaSeleccionada.fechaLimitePago).format(
                          "D [de] MMMM [de] YYYY, HH:mm [hs]",
                        )
                      : "Sin fecha"}
                  </Typography>
                </Box>
              </Stack>

              {reservaSeleccionada.notas && (
                <Box sx={{ mb: 3 }}>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600, mb: 1, color: "#1e293b" }}
                  >
                    Notas
                  </Typography>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "#f8fafc",
                      borderRadius: 2,
                      border: "1px solid #f1f5f9",
                    }}
                  >
                    <Typography variant="body2" sx={{ color: "#64748b" }}>
                      {reservaSeleccionada.notas}
                    </Typography>
                  </Box>
                </Box>
              )}

              <Stack spacing={1.5}>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<EditOutlinedIcon />}
                  onClick={() =>
                    navigate(
                      `/reservas/${reservaSeleccionada._id || reservaSeleccionada.id}/edit`,
                      {
                        state: { from: location.pathname },
                      },
                    )
                  }
                  sx={{
                    borderRadius: 10,
                    py: 1,
                    color: "#475569",
                    borderColor: "#cbd5e1",
                    textTransform: "none",
                    fontWeight: 600,
                  }}
                >
                  Editar Reserva
                </Button>

                {reservaSeleccionada.estado === "cancelado" && (
                  <Box sx={{ display: "flex", gap: 1.5 }}>
                    <Button
                      variant="outlined"
                      fullWidth
                      startIcon={<AccessTimeIcon />}
                      onClick={handleReactivar24h}
                      sx={{
                        borderRadius: 10,
                        py: 1,
                        color: "#10b981",
                        borderColor: "#a7f3d0",
                        bgcolor: "#ecfdf5",
                        textTransform: "none",
                        fontWeight: 600,
                        "&:hover": { bgcolor: "#d1fae5" },
                      }}
                    >
                      Reactivar (+24h)
                    </Button>

                    <Button
                      variant="outlined"
                      fullWidth
                      startIcon={<VisibilityOffOutlinedIcon />}
                      onClick={handleOcultarReserva}
                      sx={{
                        borderRadius: 10,
                        py: 1,
                        color: "#ef4444",
                        borderColor: "#fca5a5",
                        bgcolor: "#fef2f2",
                        textTransform: "none",
                        fontWeight: 600,
                        "&:hover": { bgcolor: "#fee2e2" },
                      }}
                    >
                      Ocultar
                    </Button>
                  </Box>
                )}
              </Stack>
            </DialogContent>
          </>
        )}
      </Dialog>
    </>
  );
}
