import { Card, Box, Typography, Chip, Button } from "@mui/material";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutlined";
import EditOutlineIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import { useNavigate } from "react-router-dom";

export default function CabanaTarjeta({ cabana, eliminarCabana }) {
  const navigate = useNavigate();
  return (
    <Card
      sx={{
        borderRadius: 4,
        border: "1px solid #e0e0e0",
        boxShadow: "none",
        p: 2.5,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
      }}
    >
      <Box>
        {/* Encabezado: Ícono y Estado */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Box
            sx={{
              backgroundColor: "#f5f6f8",
              borderRadius: "50%",
              p: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <HomeOutlinedIcon sx={{ color: "#5a6b82" }} />
          </Box>

          <Chip
            label={cabana.disponibleParaAlquilar ? "Disponible" : "Ocupada"}
            size="small"
            sx={{
              backgroundColor: cabana.disponibleParaAlquilar
                ? "#e6f8eb"
                : "#fbeaea",
              color: cabana.disponibleParaAlquilar ? "#0b9668" : "#dc3545",
              fontWeight: 600,
              fontSize: "0.75rem",
            }}
          />
        </Box>

        {/* Cuerpo: Nombre y Capacidad */}
        <Typography
          variant="h6"
          sx={{ fontWeight: 700, mb: 1, color: "#1c2434" }}
        >
          {cabana.nombre}
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            color: "#64748b",
            mb: 3,
          }}
        >
          <PeopleOutlineIcon sx={{ fontSize: 18, mr: 1 }} />
          <Typography variant="body2">
            Capacidad: <strong>{cabana.capacidad} huéspedes</strong>
          </Typography>
        </Box>
      </Box>

      {/* Pie: Botones de Acción */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
        <Button
          onClick={() => navigate(`/historialReservas?cabanaId=${cabana._id}`)}
          variant="outlined"
          size="small"
          sx={{
            borderRadius: 5,
            textTransform: "none",
            color: "#0288d1",
            borderColor: "#b3e5fc",
            "&:hover": { borderColor: "#0288d1", backgroundColor: "#e1f5fe" },
          }}
        >
          Historial
        </Button>
        <Button
          onClick={() => navigate(`/cabanas/${cabana._id}/edit`)}
          variant="outlined"
          size="small"
          startIcon={<EditOutlineIcon sx={{ fontSize: 16 }} />}
          sx={{
            borderRadius: 5,
            textTransform: "none",
            color: "#8e24aa",
            borderColor: "#e1bee7",
            "&:hover": { borderColor: "#8e24aa", backgroundColor: "#f3e5f5" },
          }}
        >
          Editar
        </Button>
        <Button
          onClick={() => {
            eliminarCabana(cabana);
          }}
          variant="outlined"
          size="small"
          startIcon={<DeleteOutlineIcon sx={{ fontSize: 16 }} />}
          sx={{
            borderRadius: 5,
            textTransform: "none",
            color: "#d32f2f",
            borderColor: "#ffcdd2",
            "&:hover": { borderColor: "#d32f2f", backgroundColor: "#ffebee" },
          }}
        >
          Borrar
        </Button>
      </Box>
    </Card>
  );
}
