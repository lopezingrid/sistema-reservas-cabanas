import {
  Box,
  Typography,
  Grid,
  Paper,
  Chip,
  LinearProgress,
  Divider,
  Button,
  CircularProgress,
} from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import CleaningServicesIcon from "@mui/icons-material/CleaningServices";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import { useState, useEffect } from "react";

import ContenedorPrinc from "../../components/layout/ContenedorPrinc";
import GrillaSuperior from "../../components/inicio/GrillaSuperior";
import GrillaInferior2x2 from "../../components/inicio/GrillaInferior2x2";

export default function Dashboard() {
  const [datos, setDatos] = useState(null);

  // Extraemos la carga de datos para poder reutilizarla
  const cargarDatos = () => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then((data) => setDatos(data))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  return (
    <ContenedorPrinc>
      {/* Contenedor principal centrado y con ancho máximo */}
      <Box sx={{ width: "100%", py: 2 }}>
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h3"
            sx={{ fontWeight: 800, color: "#1c2434", mb: 0.5 }}
          >
            Dashboard
          </Typography>
          <Typography variant="body1" sx={{ color: "#64748b" }}>
            Resumen diario de ocupación, movimientos y prioridades
          </Typography>
        </Box>

        {!datos ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "50vh",
            }}
          >
            <CircularProgress size={50} sx={{ color: "#0d6efd", mb: 2 }} />
            <Typography
              variant="body1"
              sx={{ color: "#64748b", fontWeight: 500 }}
            >
              Cargando dashboard...
            </Typography>
          </Box>
        ) : (
          <Box>
            {/* GRILLA SUPERIOR: 3 bloquesitos rectángulares */}
            <GrillaSuperior datos={datos} />

            {/* GRILLA DE PRIORIDADES EN 2 COLUMNAS (Responsive: xs=12 para móviles, md=6 para PC) */}
            <GrillaInferior2x2
              datos={datos}
              onReservaActualizada={cargarDatos}
            />
          </Box>
        )}
      </Box>
    </ContenedorPrinc>
  );
}
