import { useState, useEffect } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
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
  Pagination,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import dayjs from "dayjs";

import ContenedorPrinc from "../../components/layout/ContenedorPrinc";
import ListaReservas from "../../components/reservas/ListaReservas";

export default function HistorialReservas() {
  const navigate = useNavigate();
  const location = useLocation();

  // Leo los params de la url
  const [searchParams, setSearchParams] = useSearchParams();
  const cabanaIdParam = searchParams.get("cabanaId"); // Retorna el ID o null si no hay filtro

  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);

  const [limite, setLimite] = useState(10);
  const [paginaActual, setPaginaActual] = useState(1);
  const [paginasTotales, setPaginasTotales] = useState(1);

  const [reservaSeleccionada, setReservaSeleccionada] = useState(null);
  const [cabanaFiltrada, setCabanaFiltrada] = useState(null);

  useEffect(() => {
    const obtenerDatosDelBackend = async () => {
      setCargando(true);

      try {
        let url = `/reservas?page=${paginaActual}&limit=${limite}`;

        if (cabanaIdParam) {
          url += `&cabanaId=${cabanaIdParam}`;

          // Busco el nombre de la cabaña por la cual estoy filtrando
          const respuestaCabanaFiltrada = await fetch(
            `/cabanas/${cabanaIdParam}`,
          );
          const dataCabanaFiltrada = await respuestaCabanaFiltrada.json();

          const objetoCabanaFiltrada = dataCabanaFiltrada.cabana;

          setCabanaFiltrada(objetoCabanaFiltrada);
        }

        const respuestaReservas = await fetch(url);
        const dataReservas = await respuestaReservas.json();

        setReservas(dataReservas.reservas || []);
        setPaginasTotales(dataReservas.paginasTotales || 1);
      } catch (error) {
        console.error("Error al traer las reservas:", error);
      } finally {
        setCargando(false);
      }
    };
    obtenerDatosDelBackend();

    // Scrollea suavemente al inicio de la página al cambiar de página o límite
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [paginaActual, limite, cabanaIdParam]);

  // Función opcional para quitar el filtro y volver a ver todas
  const handleLimpiarFiltro = () => {
    setSearchParams({}); // Quita los parámetros de la URL
    setPaginaActual(1);
  };

  const handleCloseModal = () => setReservaSeleccionada(null);

  return (
    <ContenedorPrinc>
      {/* Indicador visual de que la lista está filtrada */}
      {cabanaIdParam && (
        <Box sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" sx={{ color: "#64748b" }}>
            Filtrando por cabaña: <strong>{cabanaFiltrada?.nombre}</strong>
          </Typography>
          <Chip
            label="Quitar filtro"
            onDelete={handleLimpiarFiltro}
            color="primary"
            variant="outlined"
            size="small"
          />
        </Box>
      )}

      {/* Header Principal */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 3,
        }}
      >
        {/* Textos Izquierda */}
        <Box>
          <Typography
            variant="h3"
            sx={{ fontWeight: 800, color: "#1c2434", mb: 1 }}
          >
            Historial de
            <br />
            Reservas
          </Typography>
          <Typography variant="body1" sx={{ color: "#64748b" }}>
            Gestión general e historial de estadías
          </Typography>
        </Box>

        {/* Controles Derecha */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography
            variant="caption"
            sx={{ fontWeight: 700, color: "#64748b" }}
          >
            MOSTRAR:
          </Typography>
          <Select
            size="small"
            value={limite}
            onChange={(e) => {
              setLimite(e.target.value);
              setPaginaActual(1); // Si cambia el límite, volvemos a la pag 1
            }}
            sx={{ borderRadius: 10, bgcolor: "#fff", minWidth: 80 }}
          >
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={20}>20</MenuItem>
            <MenuItem value={50}>50</MenuItem>
          </Select>

          <Button
            onClick={() =>
              navigate("/reservas/new", {
                state: { from: location.pathname },
              })
            }
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              backgroundColor: "#007bff",
              borderRadius: 6,
              textTransform: "none",
              fontWeight: 600,
              px: 3,
              py: 1,
              "&:hover": { backgroundColor: "#0056b3" },
            }}
          >
            Nueva Reserva
          </Button>
        </Box>
      </Box>

      {/* Grilla o Rueda de Carga */}
      {cargando ? (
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
            Cargando reservas...
          </Typography>
        </Box>
      ) : (
        <>
          <ListaReservas
            reservas={reservas}
            onSeleccionarReserva={(reserva) => setReservaSeleccionada(reserva)}
          />

          {/* Contenedor de Paginación */}
          {paginasTotales > 1 && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: 4,
                mb: 2,
              }}
            >
              <Pagination
                count={paginasTotales} // Cantidad total de páginas
                page={paginaActual} // Página activa
                onChange={(event, value) => setPaginaActual(value)} // Cambia la página al hacer clic
                color="primary"
                shape="rounded"
                size="medium"
                showFirstButton
                showLastButton
              />
            </Box>
          )}
        </>
      )}

      <Dialog
        open={Boolean(reservaSeleccionada)}
        onClose={handleCloseModal}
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
              onClick={handleCloseModal}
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

              {/* Recuadro de Notas */}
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

              {/* Botones de Acción */}
              <Stack spacing={1.5}>
                {/* Botón Editar */}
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
                  Editar
                </Button>
              </Stack>
            </DialogContent>
          </>
        )}
      </Dialog>
    </ContenedorPrinc>
  );
}
