import { useState, useEffect } from "react";
import ContenedorPrinc from "../../components/layout/ContenedorPrinc";
import {
  Box,
  Paper,
  Typography,
  TextField,
  FormControlLabel,
  Switch,
  Button,
  Alert,
} from "@mui/material";
import { useNavigate, useParams, useLocation } from "react-router-dom";

export default function NewCabana() {
  const navigate = useNavigate();
  const location = useLocation();

  const rutaOrigen = location.state?.from || "/cabanas";

  const { id } = useParams();

  const [formData, setFormData] = useState({
    nombre: "",
    capacidad: "",
    disponibleParaAlquilar: true,
  });

  const [mensaje, setMensaje] = useState({ tipo: "", texto: "" });
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    const obtenerDatosDelBackend = async () => {
      try {
        const respuestaCabana = await fetch(`/cabanas/${id}`);
        const dataCabana = await respuestaCabana.json();

        if (respuestaCabana.ok && dataCabana) {
          const c = dataCabana.cabana;

          setFormData({
            nombre: c.nombre,
            capacidad: c.capacidad,
            disponibleParaAlquilar: c.disponibleParaAlquilar,
          });
        } else {
          setMensaje({
            tipo: "error",
            texto: "No se pudo encontrar la reserva especificada.",
          });
        }
      } catch (error) {
        console.error("Error al cargar la cabaña: ", error);
        setMensaje({
          tipo: "error",
          texto: "Error al conectar con el servidor.",
        });
      }
    };

    obtenerDatosDelBackend();
  }, [id]);

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSwitchChange = (evt) => {
    setFormData((prev) => ({
      ...prev,
      disponibleParaAlquilar: evt.target.checked,
    }));
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setCargando(true);
    setMensaje({ tipo: "", texto: "" });

    try {
      const respuesta = await fetch(`/cabanas/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        // IEnvuelvo los datos bajo la clave "cabana" tal como lo espera req.body.cabana
        body: JSON.stringify({ cabana: formData }),
      });

      const data = await respuesta.json();

      if (respuesta.ok && data.success) {
        setMensaje({
          tipo: "success",
          texto: data.mensaje || "¡Cabaña actualizada correctamente!",
        });

        // setFormData({
        //   nombre: "",
        //   capacidad: "",
        //   disponibleParaAlquilar: true,
        // });

        setTimeout(() => navigate("/cabanas"), 500);
      } else {
        setMensaje({
          tipo: "error",
          texto: data.error || "Ocurrió un error al guardar la cabaña.",
        });
      }
    } catch (error) {
      console.error("Error enviando datos:", error);
      setMensaje({
        tipo: "error",
        texto: "Error de conexión con el servidor.",
      });
    } finally {
      setCargando(false);
    }
  };

  return (
    <ContenedorPrinc>
      <Paper
        elevation={0}
        sx={{
          p: 4,
          borderRadius: 3,
          border: "1px solid #e2e8f0",
          maxWidth: 600,
          mx: "auto",
          mt: 5,
        }}
      >
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, mb: 3, color: "#1c2434" }}
        >
          Editar Cabaña
        </Typography>
        {mensaje.texto && (
          <Alert severity={mensaje.tipo} sx={{ mb: 3 }}>
            {mensaje.texto}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
        >
          {/* Nombre */}
          <TextField
            label="Nombre de la Cabaña"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
            fullWidth
          />
          {/* Capacidad máxima (personas xdxdxd) */}
          <TextField
            label="Capacidad Máxima (personas)"
            name="capacidad"
            type="number"
            value={formData.capacidad}
            onChange={handleChange}
            required
            fullWidth
          />
          {/* Disponible para Alquilar */}
          <FormControlLabel
            control={
              <Switch
                checked={formData.disponibleParaAlquilar}
                onChange={handleSwitchChange}
                color="primary"
              />
            }
            label="Disponible para alquilar"
          />
          {/* Botón Guardar */}
          <Button
            type="submit"
            variant="contained"
            disabled={cargando}
            sx={{
              mt: 2,
              py: 1.2,
              borderRadius: 2,
              fontWeight: 600,
              backgroundColor: "#007bff",
              "&:hover": { backgroundColor: "#0056b3" },
            }}
          >
            {cargando ? "Guardando..." : "Guardar Cabaña"}
          </Button>
          <Button
            type="button"
            variant="outlined"
            onClick={() => navigate(rutaOrigen)}
            sx={{
              py: 1.2,
              borderRadius: 2,
              fontWeight: 600,
              color: "#64748b",
              borderColor: "#cbd5e1",
              "&:hover": {
                backgroundColor: "#f1f5f9",
                borderColor: "#94a3b8",
              },
            }}
          >
            Cancelar
          </Button>
        </Box>
      </Paper>
    </ContenedorPrinc>
  );
}
