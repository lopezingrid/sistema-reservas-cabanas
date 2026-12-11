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
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import { formatearFecha, calcularDetalleHoras } from "./HelperHorasYFechas";

export default function BloqueInferiorIndividual({
  datos,
  titulo,
  subtitulo,
  lista = [],
  esPlazoPago = false,
  onClickReserva,
  esLimpieza = false,
}) {
  // console.log(lista);

  const backgroundColorBloque = datos.bloque.backgroundColor;
  const colorBorde = datos.border.color;
  const backgroundColorIcono = datos.icono.backgroundColor;
  const colorTexto1 = datos.texto1.color;
  const colorTexto2 = datos.texto2.color;

  // Función para darle color dinámico a la etiqueta (Chip)
  const obtenerEstiloChip = (estado) => {
    const est = estado?.toLowerCase() || "";
    if (est === "vencido") {
      return { bg: "#FFF0F2", color: "#D32F2F", border: "#FFCDD2" }; // Rojizo
    }
    return { bg: "#FFF8E1", color: "#F57F17", border: "#FFECB3" }; // Amarillento (Pendiente)
  };
  return (
    <>
      <Grid size={{ xs: 12, md: 6 }}>
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 4,
            backgroundColor: `${backgroundColorBloque}`,
            border: `1px solid ${colorBorde}`,
            height: 450,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Encabezado del bloque */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                backgroundColor: `${backgroundColorIcono}`,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LoginIcon fontSize="small"></LoginIcon>
            </Box>
            <Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  color: `${colorTexto1}`,
                  lineHeight: 1.2,
                }}
              >
                {titulo}
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: `${colorTexto2}`, fontWeight: 600 }}
              >
                {lista.length} {subtitulo}
              </Typography>
            </Box>
          </Box>

          {/* Contenido CONDICIONAL del bloque */}
          {/* Lista con scroll */}
          {lista.length === 0 ? (
            <Paper
              elevation={0}
              sx={{
                p: 4,
                borderRadius: 3,
                flexGrow: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#fff",
              }}
            >
              <Typography sx={{ color: colorTexto1, fontWeight: 500 }}>
                No hay {titulo.toLowerCase()} para hoy.
              </Typography>
            </Paper>
          ) : (
            <Box
              sx={{
                minHeight: 0,
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
                gap: 1.5, // Separación entre tarjetas
                overflowY: "auto", // Activa el scroll vertical
                pr: 1, // Un poquito de padding a la derecha para que el scroll no pise la tarjeta

                // Estilizado de la barra de Scroll para que quede igual a tu foto
                "&::-webkit-scrollbar": { width: "6px" },
                "&::-webkit-scrollbar-track": { background: "transparent" },
                "&::-webkit-scrollbar-thumb": {
                  background: "#cbd5e1",
                  borderRadius: "10px",
                },
              }}
            >
              {lista.map((item, index) => {
                const limite = new Date(item.fechaLimitePago);
                const ahora = new Date();
                const estaVencido = limite - ahora < 0;

                return (
                  <Paper
                    key={item._id || index}
                    elevation={0}
                    onClick={() => onClickReserva(item)}
                    sx={{
                      mt: index === 0 ? "4px" : 0,
                      p: 2,
                      borderRadius: 3, // Un poquito más redondos queda más moderno
                      display: "flex",
                      flexDirection: "column",
                      gap: 1.5,
                      backgroundColor: "#fff",
                      // Una sombra súper suave, estilo Apple/Stripe
                      boxShadow: "0 2px 10px rgba(0,0,0,0.03)",
                      border: "1px solid #cbd5e1",
                      cursor: "pointer",
                      transition: "all 0.2s ease-in-out",
                      "&:hover": {
                        boxShadow: "0 6px 16px rgba(0,0,0,0.08)", // Sombra por debajo
                        transform: "translateY(-2px)", // Lo levanta 2 píxeles hacia arriba
                        borderColor: "#cbd5e1", // Oscurece apenitas el borde
                      },
                    }}
                  >
                    {/* --- PARTE SUPERIOR: Cabaña, Huésped y Estado --- */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 0.5,
                        }}
                      >
                        {/* Cabaña */}
                        <Typography
                          sx={{
                            fontWeight: 800,
                            color: "#0f172a",
                            fontSize: "1rem",
                          }}
                        >
                          {item.cabana?.nombre || "Cabaña"}
                        </Typography>

                        {/* Huésped (con ícono sutil) */}
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                            color: "#64748b",
                          }}
                        >
                          <PersonOutlineIcon sx={{ fontSize: 16 }} />
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {item.huespedNombre}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Chip de Estado */}
                      <Chip
                        label={item.estado || "Pendiente"}
                        size="small"
                        sx={{
                          backgroundColor: backgroundColorBloque, // Tu color dinámico
                          color: colorTexto1,
                          fontWeight: 700,
                          borderRadius: 1.5,
                          textTransform: "capitalize",
                          height: 24, // Más bajito y sutil
                        }}
                      />
                    </Box>

                    {/* --- LÍNEA DIVISORIA SUTIL --- */}
                    <Box
                      sx={{
                        height: "1px",
                        backgroundColor: "#f1f5f9",
                        width: "100%",
                      }}
                    />

                    {/* --- PARTE INFERIOR: Fechas y Reloj (Secundario) --- */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      {/* Fechas con ícono de calendario */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          color: "#0284c7",
                        }}
                      >
                        <CalendarTodayIcon sx={{ fontSize: 14 }} />
                        <Typography variant="caption" sx={{ fontWeight: 600 }}>
                          {item.fechaCheckIn && item.fechaCheckOut
                            ? `${formatearFecha(item.fechaCheckIn)} - ${formatearFecha(item.fechaCheckOut)}`
                            : "Sin fechas"}
                        </Typography>
                      </Box>

                      {/* Reloj Dinámico (Solo en Plazos de Pago) */}
                      {esPlazoPago && (
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                          }}
                        >
                          {estaVencido ? (
                            <Typography
                              sx={{ fontSize: "14px", lineHeight: 1 }}
                            >
                              ⚠️
                            </Typography>
                          ) : (
                            <AccessTimeIcon
                              sx={{ fontSize: 14, color: "#64748b" }}
                            />
                          )}
                          <Typography
                            variant="caption"
                            sx={{
                              fontWeight: 700,
                              color: estaVencido ? "#d32f2f" : "#334155",
                            }}
                          >
                            {calcularDetalleHoras(item.fechaLimitePago)}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  </Paper>
                );
              })}
            </Box>
          )}
        </Paper>
      </Grid>
    </>
  );
}
