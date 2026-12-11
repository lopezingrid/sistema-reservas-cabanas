import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  Button,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ListaCabanas from "../../components/cabanas/ListaCabanas";
import ContenedorPrinc from "../../components/layout/ContenedorPrinc";
import { useNavigate, useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import ErrorIcon from "@mui/icons-material/Error";

export default function IndexCabanas() {
  const navigate = useNavigate();
  const location = useLocation();

  const [cabanas, setCabanas] = useState([]);
  const [cargando, setCargando] = useState(true);

  // Estado para saber qué cabaña se quiere eliminar (null cuando el modal está cerrado)
  const [cabanaAEliminar, setCabanaAEliminar] = useState(null);
  const [cargandoEliminar, setCargandoEliminar] = useState(false);

  // Abrir el modal guardando la cabaña elegida
  const handleAbrirConfirmacion = (cabana) => {
    setCabanaAEliminar(cabana);
  };

  const handleCerrarModal = () => {
    setCabanaAEliminar(null);
  };

  // Confirmar y ejecutar la eliminación contra el backend
  const handleConfirmarEliminar = async () => {
    if (!cabanaAEliminar) return;

    setCargandoEliminar(true);
    const id = cabanaAEliminar._id || cabanaAEliminar.id;

    try {
      const respuesta = await fetch(`/cabanas/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (respuesta.ok) {
        // Sacamos la cabaña del estado local para actualizar la UI al instante
        setCabanas((prev) => prev.filter((c) => (c._id || c.id) !== id));
        handleCerrarModal();
      } else {
        console.error("Error al eliminar la cabaña");
      }
    } catch (error) {
      console.error("Error de red: ", error);
    } finally {
      setCargandoEliminar(false);
    }
  };

  useEffect(() => {
    const obtenerDatosDelBackend = async () => {
      try {
        const respuestaCabanas = await fetch("/api/cabanas", {
          credentials: "include", // 👈 Obligatorio para que envíe la cookie de sesión
        });
        const dataCabanas = await respuestaCabanas.json();
        setCabanas(dataCabanas);
      } catch (error) {
        console.error("Error al traer los datos: ", error);
      } finally {
        setCargando(false);
      }
    };
    obtenerDatosDelBackend();
  }, []);

  return (
    <ContenedorPrinc>
      {/* Encabezado Principal */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h3"
            sx={{ fontWeight: 800, color: "#1c2434", mb: 1 }}
          >
            Mis Cabañas
          </Typography>
          <Typography variant="body1" sx={{ color: "#64748b" }}>
            Administrá las unidades, capacidades y disponibilidad del complejo
          </Typography>
        </Box>

        <Button
          onClick={() =>
            navigate("/cabanas/new", { state: { from: location.pathname } })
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
          Nueva Cabaña
        </Button>
      </Box>

      {/* Listado o Cargando */}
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
            Cargando cabañas...
          </Typography>
        </Box>
      ) : (
        <ListaCabanas
          cabanas={cabanas}
          eliminarCabana={handleAbrirConfirmacion}
        />
      )}

      <Dialog
        open={Boolean(cabanaAEliminar)}
        onClose={handleCerrarModal}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: { borderRadius: 4, p: 2, textAlign: "center" },
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: 80,
            height: 80,
            borderRadius: "50%",
            border: "4px solid #f8bb86",
            color: "#f8bb86",
            mx: "auto",
            mt: 2,
            mb: 2,
          }}
        >
          <Typography
            sx={{ fontSize: "2.8rem", fontWeight: 300, lineHeight: 1 }}
          >
            !
          </Typography>
        </Box>
        <DialogTitle
          sx={{
            fontWeight: 800,
            color: "#1c2434",
            pb: 1,
            fontSize: "1.5rem",
          }}
        >
          ¿Eliminar cabaña?
        </DialogTitle>

        <DialogContent>
          <DialogContentText sx={{ color: "#64748b", fontSize: "1.2rem" }}>
            Estás a punto de eliminar la cabaña{" "}
            <strong>{cabanaAEliminar?.nombre}</strong>. Esta acción no se puede
            deshacer.
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button
            onClick={handleCerrarModal}
            variant="outlined"
            disabled={cargandoEliminar}
            sx={{
              borderRadius: 6,
              textTransform: "none",
              fontWeight: 600,
              color: "#64748b",
              borderColor: "#cbd5e1",
            }}
          >
            Cancelar
          </Button>

          <Button
            onClick={handleConfirmarEliminar}
            variant="contained"
            color="error"
            disabled={cargandoEliminar}
            sx={{
              borderRadius: 6,
              textTransform: "none",
              fontWeight: 600,
              backgroundColor: "#ef4444",
              "&:hover": { backgroundColor: "#dc2626" },
            }}
          >
            {cargandoEliminar ? "Eliminando..." : "Eliminar"}
          </Button>
        </DialogActions>
      </Dialog>
    </ContenedorPrinc>
  );
}
