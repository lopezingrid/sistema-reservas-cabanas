import {
  Dialog,
  DialogContent,
  IconButton,
  Typography,
  Box,
  Grid,
  Paper,
  Chip,
  Button,
  DialogActions,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import { useState } from "react";

import ModalDetalleReserva from "./ModalDetalleReserva";

export default function ModalAgendaManana({
  open,
  onClose,
  checkIns = [],
  checkOuts = [],
}) {
  // 1. Creamos el estado para guardar la reserva clickeada
  const [reservaModal, setReservaModal] = useState(null);

  // 2. Funcion que se le pasa a los bloques del dashboard
  const abrirModal = (reserva) => {
    onClose();

    setTimeout(() => {
      setReservaModal(reserva);
    }, 150);

    // 2do: Esperamos 150 milisegundos y recién ahí cerramos el modal de la agenda
    // setTimeout(() => {
    //   onClose();
    // }, 150);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            sx: { borderRadius: 4, p: 2 },
          },
        }}
      >
        {/* Encabezado del Modal */}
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
              Agenda para Mañana
            </Typography>
            <Typography variant="body2" sx={{ color: "#64748b" }}>
              Resumen de movimientos previstos
            </Typography>
          </Box>
          <IconButton onClick={onClose} sx={{ color: "#64748b" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <DialogContent sx={{ p: 1 }}>
          <Grid container spacing={3}>
            {/* COLUMNA IZQUIERDA: CHECK INS */}
            <Grid xs={12} md={6} size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  bgcolor: "#f0fdf4",
                  border: "1px solid #bbf7d0",
                  borderRadius: 4,
                  p: 2.5,
                  height: "100%",
                  minHeight: 300,
                }}
              >
                {/* Título Check Ins */}
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}
                >
                  <Box
                    sx={{
                      bgcolor: "#16a34a",
                      color: "white",
                      p: 1.5,
                      borderRadius: "50%",
                      display: "flex",
                    }}
                  >
                    <LoginIcon />
                  </Box>
                  <Box>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 700,
                        color: "#166534",
                        lineHeight: 1.2,
                      }}
                    >
                      Check Ins
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#15803d" }}>
                      {checkIns.length} ingresos
                    </Typography>
                  </Box>
                </Box>

                {/* Lista de Check Ins */}
                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
                >
                  {checkIns.length > 0 ? (
                    checkIns.map((reserva) => (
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
                            boxShadow: "0 6px 16px rgba(0,0,0,0.08)", // Sombra por debajo
                            transform: "translateY(-2px)", // Lo levanta 2 píxeles hacia arriba
                            borderColor: "#cbd5e1", // Oscurece apenitas el borde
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
                            <Typography
                              variant="body2"
                              sx={{ color: "#64748b" }}
                            >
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
                              bgcolor: "#dcfce7",
                              color: "#166534",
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
                        No hay ingresos programados para mañana.
                      </Typography>
                    </Paper>
                  )}
                </Box>
              </Box>
            </Grid>

            {/* COLUMNA DERECHA: CHECK OUTS */}
            <Grid xs={12} md={6} size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  bgcolor: "#fff7ed",
                  border: "1px solid #fed7aa",
                  borderRadius: 4,
                  p: 2.5,
                  height: "100%",
                  minHeight: 300,
                }}
              >
                {/* Título Check Outs */}
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}
                >
                  <Box
                    sx={{
                      bgcolor: "#ea580c",
                      color: "white",
                      p: 1.5,
                      borderRadius: "50%",
                      display: "flex",
                    }}
                  >
                    <LogoutIcon />
                  </Box>
                  <Box>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 700,
                        color: "#9a3412",
                        lineHeight: 1.2,
                      }}
                    >
                      Check Outs
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#c2410c" }}>
                      {checkOuts.length} salidas
                    </Typography>
                  </Box>
                </Box>

                {/* Lista de Check Outs */}
                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
                >
                  {checkOuts.length > 0 ? (
                    checkOuts.map((reserva) => (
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
                            boxShadow: "0 6px 16px rgba(0,0,0,0.08)", // Sombra por debajo
                            transform: "translateY(-2px)", // Lo levanta 2 píxeles hacia arriba
                            borderColor: "#cbd5e1", // Oscurece apenitas el borde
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
                            <Typography
                              variant="body2"
                              sx={{ color: "#64748b" }}
                            >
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
                              bgcolor: "#ffedd5",
                              color: "#9a3412",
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
                        No hay salidas programadas para mañana.
                      </Typography>
                    </Paper>
                  )}
                </Box>
              </Box>
            </Grid>
          </Grid>

          {/* Botón Cerrar Inferior */}
          <DialogActions sx={{ px: 3, pt: 3 }}>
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

      {reservaModal && (
        <ModalDetalleReserva
          reservaSeleccionada={reservaModal}
          setReservaSeleccionada={setReservaModal}
        />
      )}
    </>
  );
}
