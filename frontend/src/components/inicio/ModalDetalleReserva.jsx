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
import CleaningServicesIcon from "@mui/icons-material/CleaningServices";
import PaidOutlinedIcon from "@mui/icons-material/PaidOutlined";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import dayjs from "dayjs";

export default function ModalDetalleReserva({
  reservaSeleccionada,
  setReservaSeleccionada,
  onReservaActualizada,
  origen,
}) {
  const navigate = useNavigate();
  const location = useLocation(); // Lo importamos directamente acá para que sea más limpio
  const [cargandoAccion, setCargandoAccion] = useState(false);

  const handleCerrarModal = () => setReservaSeleccionada(null);

  // Función genérica para enviar modificaciones parciales al backend
  const handleActualizarReserva = async (cambios) => {
    if (!reservaSeleccionada) return;
    setCargandoAccion(true);

    const id = reservaSeleccionada._id || reservaSeleccionada.id;
    const cabanaId =
      reservaSeleccionada.cabana?._id || reservaSeleccionada.cabana;

    const datosAEnviar = {
      ...reservaSeleccionada,
      cabana: cabanaId,
      ...cambios,
    };

    // Le borramos el ID al objeto antes de mandarlo para que el backend no se queje
    delete datosAEnviar._id;
    delete datosAEnviar.id;
    delete datosAEnviar.__v;

    // Borramos las fechas automáticas que el backend no deja tocar
    delete datosAEnviar.createdAt;
    delete datosAEnviar.updatedAt;

    try {
      const res = await fetch(`/reservas/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ reserva: datosAEnviar }),
      });

      if (res.ok) {
        handleCerrarModal();

        if (onReservaActualizada) {
          onReservaActualizada(); // Recarga los datos del dashboard
        }
      } else {
        console.error("Error al actualizar la reserva");
      }
    } catch (error) {
      console.error("Error de conexión al actualizar la reserva:", error);
    } finally {
      setCargandoAccion(false);
    }
  };

  // Verificamos si requiere acción de limpieza o pago
  const esPendienteLimpieza =
    reservaSeleccionada?.limpiezaPrevia !== "limpio" && origen === "limpieza";

  const esPendientePago =
    reservaSeleccionada?.estado !== "pago" && origen === "pago";

  return (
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
          {/* Botón de Cierre (X) */}
          <IconButton
            onClick={handleCerrarModal}
            sx={{ position: "absolute", right: 20, top: 20, color: "#64748b" }}
          >
            <CloseIcon />
          </IconButton>

          <DialogContent sx={{ p: 2 }}>
            {/* Encabezado con Icono de Casa */}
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
                sx={{ fontWeight: 700, textAlign: "center", color: "#1e293b" }}
              >
                {reservaSeleccionada.cabana?.nombre ||
                  reservaSeleccionada.cabanaNombre ||
                  "Cabaña"}{" "}
                - {reservaSeleccionada.huespedNombre}
              </Typography>
            </Box>
            {/* Lista de Detalles */}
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
                  {dayjs(
                    reservaSeleccionada.fechaCheckIn ||
                      reservaSeleccionada.start,
                  ).format("D [de] MMMM [de] YYYY")}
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
                  {dayjs(
                    reservaSeleccionada.fechaCheckOut ||
                      reservaSeleccionada.end,
                  ).format("D [de] MMMM [de] YYYY")}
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
                    bgcolor:
                      reservaSeleccionada.limpiezaPrevia === "limpio"
                        ? "#dcfce7"
                        : "#fef3c7",
                    color:
                      reservaSeleccionada.limpiezaPrevia === "limpio"
                        ? "#166534"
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

            {/* Recuadro de Notas */}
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
                  {reservaSeleccionada.notas ||
                    "No hay notas para esta reserva."}
                </Typography>
              </Box>
            </Box>

            {/* Botones de Acción */}
            <Stack spacing={1.5}>
              {/* Botón: Marcar como Limpio (si está pendiente de limpieza) */}
              {esPendienteLimpieza && (
                <Button
                  variant="contained"
                  fullWidth
                  disabled={cargandoAccion}
                  startIcon={<CleaningServicesIcon />}
                  onClick={() =>
                    handleActualizarReserva({ limpiezaPrevia: "limpio" })
                  }
                  sx={{
                    borderRadius: 10,
                    py: 1,
                    bgcolor: "#7e22ce",
                    color: "#fff",
                    textTransform: "none",
                    fontWeight: 600,
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#6b21a8", boxShadow: "none" },
                  }}
                >
                  {cargandoAccion ? "Actualizando..." : "Marcar como Limpio"}
                </Button>
              )}

              {/* Botón: Marcar como Pago (si está pendiente de pago) */}
              {esPendientePago && (
                <Button
                  variant="contained"
                  fullWidth
                  disabled={cargandoAccion}
                  startIcon={<PaidOutlinedIcon />}
                  onClick={() => handleActualizarReserva({ estado: "pago" })}
                  sx={{
                    borderRadius: 10,
                    py: 1,
                    bgcolor: "#16a34a",
                    color: "#fff",
                    textTransform: "none",
                    fontWeight: 600,
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#15803d", boxShadow: "none" },
                  }}
                >
                  {cargandoAccion ? "Actualizando..." : "Marcar como Pago"}
                </Button>
              )}

              {/* Botón: Editar Reserva */}
              <Button
                variant="outlined"
                fullWidth
                startIcon={<EditOutlinedIcon />}
                onClick={() =>
                  navigate(
                    `/reservas/${reservaSeleccionada._id || reservaSeleccionada.id}/edit`,
                    { state: { from: location.pathname } },
                  )
                }
                sx={{
                  borderRadius: 10,
                  py: 1,
                  color: "#475569",
                  borderColor: "#cbd5e1",
                  textTransform: "none",
                  fontWeight: 600,
                  "&:hover": { bgcolor: "#f8fafc" },
                }}
              >
                Editar Reserva
              </Button>
            </Stack>
          </DialogContent>
        </>
      )}
    </Dialog>
  );
}
