import {
  Dialog,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Box,
  Paper,
  Chip,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import { useState } from "react";
import ModalDetalleReserva from "./ModalDetalleReserva";

export default function ModalAlojadosHoy({ open, onClose, reservas = [] }) {
  const [reservaModal, setReservaModal] = useState(null);

  const abrirModal = (reserva) => {
    setReservaModal(reserva);
    setTimeout(() => {
      onClose();
    }, 150);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: { borderRadius: 4, p: 2 },
          },
        }}
      >
        {/* Encabezado */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mb: 2,
            px: 1,
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 800, color: "#1e293b" }}>
              Personas Alojadas Hoy
            </Typography>
            <Typography variant="body2" sx={{ color: "#64748b" }}>
              Detalle de las reservas actualmente en curso
            </Typography>
          </Box>
          <IconButton onClick={onClose} sx={{ color: "#64748b" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: 1 }}>
          <Box
            sx={{
              bgcolor: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: 4,
              p: 2.5,
              minHeight: 200,
            }}
          >
            {/* Título de la sección */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
              <Box
                sx={{
                  bgcolor: "#e0f2fe",
                  color: "#0284c7",
                  p: 1.5,
                  borderRadius: "50%",
                  display: "flex",
                }}
              >
                <GroupOutlinedIcon />
              </Box>
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 700, color: "#0369a1", lineHeight: 1.2 }}
                >
                  Huéspedes Actuales
                </Typography>
                <Typography variant="body2" sx={{ color: "#0284c7" }}>
                  {reservas.length} reservas activas
                </Typography>
              </Box>
            </Box>

            {/* Lista de Reservas de Hoy */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {reservas.length > 0 ? (
                reservas.map((reserva) => (
                  <Paper
                    onClick={() => abrirModal(reserva)}
                    key={reserva._id || reserva.id}
                    elevation={0}
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      border: "1px solid #e2e8f0",
                      cursor: "pointer",
                      transition: "all 0.2s ease-in-out",
                      "&:hover": {
                        boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
                        transform: "translateY(-2px)",
                        borderColor: "#cbd5e1",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Box>
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: 700, color: "#1e293b" }}
                        >
                          {reserva.huespedNombre || "Huésped"}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "#64748b" }}>
                          <Box component="span" sx={{ fontWeight: 600 }}>
                            Cabaña:
                          </Box>{" "}
                          {reserva.cabana?.nombre ||
                            reserva.cabanaNombre ||
                            "No asignada"}
                        </Typography>
                      </Box>
                      <Chip
                        label={`${reserva.cantidadHuespedes || 1} personas`}
                        size="small"
                        sx={{
                          bgcolor: "#e0f2fe",
                          color: "#0369a1",
                          fontWeight: 600,
                        }}
                      />
                    </Box>
                  </Paper>
                ))
              ) : (
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    textAlign: "center",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <Typography variant="body2" sx={{ color: "#64748b" }}>
                    No hay huéspedes alojados en el día de hoy.
                  </Typography>
                </Paper>
              )}
            </Box>
          </Box>

          {/* Botón Cerrar */}
          <DialogActions sx={{ px: 1, pt: 3, pb: 0 }}>
            <Button
              variant="outlined"
              onClick={onClose}
              sx={{
                borderRadius: 6,
                color: "#475569",
                borderColor: "#cbd5e1",
                textTransform: "none",
                fontWeight: 600,
              }}
            >
              Cerrar
            </Button>
          </DialogActions>
        </DialogContent>
      </Dialog>

      {/* Modal de Detalle */}
      {reservaModal && (
        <ModalDetalleReserva
          reservaSeleccionada={reservaModal}
          setReservaSeleccionada={setReservaModal}
        />
      )}
    </>
  );
}
