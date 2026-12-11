import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Alert,
  Avatar,
} from "@mui/material";
import ParkIcon from "@mui/icons-material/Park";
import { AuthContext } from "../../context/AuthContext";
import ContenedorPrinc from "../../components/layout/ContenedorPrinc";

export default function Register() {
  const [nombreUsuario, setNombreUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [confirmarContrasena, setConfirmarContrasena] = useState("");
  const [error, setError] = useState("");
  const [exito, setExito] = useState(false);

  const navigate = useNavigate();
  const { setUsuario } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!nombreUsuario || !contrasena || !confirmarContrasena) {
      return setError("Por favor, completá todos los campos");
    }

    if (contrasena !== confirmarContrasena) {
      return setError("Las contraseñas no coinciden");
    }

    try {
      const respuesta = await fetch("/usuario/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ nombreUsuario, contrasena }),
      });

      const data = await respuesta.json();

      if (respuesta.ok) {
        setExito(true);
        setUsuario(data.usuario);

        setTimeout(() => {
          navigate("/");
        }, 1500);
      } else {
        setError(data.error || "Hubo un error al registrar el usuario");
      }
    } catch (err) {
      setError("Error de conexión con el servidor");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        px: 2,
        py: 5,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 5,
          borderRadius: 4,
          width: "100%",
          maxWidth: 420,
          border: "1px solid #e8e8e8",
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: 4,
          }}
        >
          <Avatar sx={{ m: 1, bgcolor: "#444444", width: 56, height: 56 }}>
            <ParkIcon fontSize="large" />
          </Avatar>
          <Typography
            component="h1"
            variant="h5"
            sx={{ fontWeight: 800, color: "#444444", mt: 1 }}
          >
            Crear Cuenta
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Registrate para acceder al sistema
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {exito && (
          <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
            ¡Usuario creado con éxito! Ingresando al sistema...
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Nuevo Usuario"
            variant="outlined"
            value={nombreUsuario}
            onChange={(e) => setNombreUsuario(e.target.value)}
            sx={{ mb: 2.5, "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          />
          <TextField
            fullWidth
            type="password"
            label="Contraseña"
            variant="outlined"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            sx={{ mb: 2.5, "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          />
          <TextField
            fullWidth
            type="password"
            label="Repetir Contraseña"
            variant="outlined"
            value={confirmarContrasena}
            onChange={(e) => setConfirmarContrasena(e.target.value)}
            sx={{ mb: 4, "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disableElevation
            disabled={exito}
            sx={{
              py: 1.5,
              borderRadius: 2,
              fontWeight: 700,
              backgroundColor: "#444444",
              "&:hover": { backgroundColor: "#2d2d2d" },
            }}
          >
            Registrarse
          </Button>

          <Box sx={{ textAlign: "center", mt: 3 }}>
            <Typography variant="body2" color="text.secondary">
              ¿Ya tenés una cuenta?{" "}
              <Link
                to="/login"
                style={{
                  textDecoration: "none",
                  color: "#1976d2",
                  fontWeight: 600,
                }}
              >
                Iniciá sesión acá
              </Link>
            </Typography>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}
