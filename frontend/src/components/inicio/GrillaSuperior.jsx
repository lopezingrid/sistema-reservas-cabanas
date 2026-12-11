import {
  Box,
  Typography,
  Grid,
  Paper,
  Chip,
  LinearProgress,
  Divider,
  Button,
} from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import CleaningServicesIcon from "@mui/icons-material/CleaningServices";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import { useState } from "react";
import ModalAgendaManana from "./ModalAgendaManana";
import ModalAlojadosHoy from "./ModalAlojadosHoy";

export default function GrillaSuperior({ datos }) {
  const [modalAlojadosHoyAbierto, setModalAlojadosHoyAbierto] = useState(false);
  const reservasHoy = datos.alojadosHoy;
  // console.log("LAS RESERVAS HOY SON: ", reservasHoy);

  const [modalAgendaMananaAbierto, setModalAgendaMananaAbierto] =
    useState(false);

  const ocupacionActual = datos?.cabanasOcupadas || 0;
  const capacidadTotal = datos?.totalCabanas || 1;
  const porcentajeOcupacion = Math.round(
    (ocupacionActual / capacidadTotal) * 100,
  );
  const totalHuespedesHoy = datos.totalHuespedesHoy;
  const ingresosManana = datos.ingresosManana;
  const salidasManana = datos.salidasManana;
  const checkInsManana = datos.checkInsManana;
  const checkOutsManana = datos.checkOutsManana;

  return (
    <>
      <Grid container spacing={2.5} sx={{ width: "100%", mb: 3 }}>
        {/* Bloque 1: Ocupación de hoy */}
        <Grid xs={12} md={4} size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 4,
              border: "1px solid #e2e8f0",
              height: "100%",
              minHeight: 120,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                variant="caption"
                sx={{ fontWeight: 700, color: "#64748b", letterSpacing: 0.5 }}
              >
                OCUPACIÓN EL DIA DE HOY
              </Typography>
              <Chip
                label={`${ocupacionActual}/${capacidadTotal}`}
                size="small"
                sx={{
                  fontWeight: 700,
                  backgroundColor: "#f1f5f9",
                  color: "#475569",
                }}
              />
            </Box>
            <Box sx={{ my: 1 }}>
              <LinearProgress
                variant="determinate"
                value={porcentajeOcupacion}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: "#e2e8f0",
                }}
              />
            </Box>
            <Typography
              variant="caption"
              sx={{ color: "#64748b", fontWeight: 600 }}
            >
              {porcentajeOcupacion}% de capacidad instalada
            </Typography>
          </Paper>
        </Grid>

        {/* Bloque 2: Personas Alojadas */}
        <Grid xs={12} md={4} size={{ xs: 12, md: 4 }}>
          <Paper
            onClick={() => setModalAlojadosHoyAbierto(true)}
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 4,
              border: "1px solid #e2e8f0",
              height: "100%",
              minHeight: 120,
              display: "flex",
              alignItems: "center",
              gap: 2,
              cursor: "pointer", // 5. Agregamos cursor pointer y hover para que parezca un botón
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
                width: 48,
                height: 48,
                borderRadius: "50%",
                backgroundColor: "#e0f2fe",
                color: "#0284c7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <GroupOutlinedIcon fontSize="medium" />
            </Box>
            <Box>
              <Typography
                variant="h4"
                sx={{ fontWeight: 800, color: "#1c2434", lineHeight: 1 }}
              >
                {/* Mostramos el total de huéspedes */}
                {totalHuespedesHoy}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#64748b", fontWeight: 500, mt: 0.5 }}
              >
                Personas alojadas hoy
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Bloque 3: Agenda de Mañana */}
        <Grid xs={12} md={4} size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 4,
              border: "1px dashed #cbd5e1",
              height: "100%",
              minHeight: 120,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography
                variant="caption"
                sx={{ fontWeight: 700, color: "#64748b", letterSpacing: 0.5 }}
              >
                AGENDA DE MAÑANA
              </Typography>
              <Button
                onClick={() => setModalAgendaMananaAbierto(true)}
                size="small"
                variant="outlined"
                sx={{
                  borderRadius: 6,
                  textTransform: "none",
                  fontSize: "0.75rem",
                  borderColor: "#cbd5e1",
                  color: "#475569",
                  py: 0.2,
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  "&:hover": {
                    boxShadow: "0 6px 16px rgba(0,0,0,0.08)", // Sombra por debajo
                    transform: "translateY(-2px)", // Lo levanta 2 píxeles hacia arriba
                    borderColor: "#cbd5e1", // Oscurece apenitas el borde
                  },
                }}
              >
                Ver más
              </Button>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
                mt: 1,
              }}
            >
              <Box sx={{ textAlign: "center" }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: "#1c2434" }}
                >
                  {ingresosManana}
                </Typography>
                <Chip
                  label="Ingresos"
                  size="small"
                  sx={{
                    backgroundColor: "#dcfce7",
                    color: "#15803d",
                    fontWeight: 700,
                  }}
                />
              </Box>
              <Divider orientation="vertical" flexItem />
              <Box sx={{ textAlign: "center" }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: "#1c2434" }}
                >
                  {salidasManana}
                </Typography>
                <Chip
                  label="Salidas"
                  size="small"
                  sx={{
                    backgroundColor: "#fef3c7",
                    color: "#b45309",
                    fontWeight: 700,
                  }}
                />
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <ModalAgendaManana
        open={modalAgendaMananaAbierto}
        onClose={() => setModalAgendaMananaAbierto(false)}
        checkIns={checkInsManana || []}
        checkOuts={checkOutsManana || []}
      />

      <ModalAlojadosHoy
        open={modalAlojadosHoyAbierto}
        onClose={() => setModalAlojadosHoyAbierto(false)}
        reservas={reservasHoy}
      />
    </>
  );
}
