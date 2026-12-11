import { useState, useRef, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Select,
  MenuItem,
  IconButton,
  Stack,
  Dialog,
  DialogContent,
  Chip,
  CircularProgress,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";

import { useNavigate, useLocation } from "react-router-dom";
import dayjs from "dayjs";

export default function ToolbarCalendario({
  handlePrev,
  handleNext,
  tituloMes,
  filtroCabana,
  handleFiltroChange,
  cabanas,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          mb: 3,
          width: "100%",
        }}
      >
        {/* 1. IZQUIERDA: Botones de navegación */}
        <Box
          sx={{
            display: "flex",
            flex: 1,
            justifyContent: { xs: "center", md: "flex-start" },
            gap: 1,
          }}
        >
          <IconButton
            onClick={handlePrev}
            sx={{ border: "1px solid #e2e8f0", bgcolor: "#fff" }}
          >
            <ChevronLeftIcon fontSize="small" />
          </IconButton>
          <IconButton
            onClick={handleNext}
            sx={{ border: "1px solid #e2e8f0", bgcolor: "#fff" }}
          >
            <ChevronRightIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* 2. CENTRO: Título del mes */}
        <Box sx={{ display: "flex", flex: 1, justifyContent: "center" }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              textTransform: "lowercase",
              color: "#0f172a",
              textAlign: "center",
            }}
          >
            {tituloMes}
          </Typography>
        </Box>

        {/* 3. DERECHA: Filtros y Acción */}
        <Box
          sx={{
            display: "flex",
            flex: 1,
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: { xs: "center", md: "flex-end" },
            gap: 2,
          }}
        >
          <Select
            size="small"
            value={filtroCabana}
            onChange={handleFiltroChange}
            sx={{
              minWidth: 200,
              borderRadius: 10,
              bgcolor: "#fff",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#e2e8f0",
              },
            }}
          >
            <MenuItem value="all">Todas las cabañas</MenuItem>
            {cabanas.map((c) => (
              <MenuItem key={c.id} value={c.id}>
                {c.title}
              </MenuItem>
            ))}
          </Select>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() =>
              navigate("/reservas/new", {
                state: { from: location.pathname },
              })
            }
            sx={{
              borderRadius: 10,
              textTransform: "none",
              fontWeight: 600,
              px: 3,
              bgcolor: "#0d6efd",
              boxShadow: "none",
              whiteSpace: "nowrap",
            }}
          >
            Nueva Reserva
          </Button>
        </Box>
      </Box>
    </>
  );
}
