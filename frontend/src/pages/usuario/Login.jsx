import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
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
import ContenedorPrinc from "../../components/layout/ContenedorPrinc";

export default function Login() {
  const [nombreUsuario, setNombreUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState("");

  const { setUsuario } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const respuesta = await fetch("/usuario/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ nombreUsuario, contrasena }),
      });

      const data = await respuesta.json();

      if (respuesta.ok) {
        setUsuario(data.usuario);
        navigate("/");
      } else {
        setError(data.error || "Error al iniciar sesión");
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
        minHeight: "80vh", // Centra la tarjeta verticalmente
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
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)", // Sombra muy sutil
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
            Bienvenido
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Ingresá a tu cuenta para continuar
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Usuario"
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
            sx={{ mb: 4, "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disableElevation
            sx={{
              py: 1.5,
              borderRadius: 2,
              fontWeight: 700,
              backgroundColor: "#444444",
              "&:hover": { backgroundColor: "#2d2d2d" },
            }}
          >
            Iniciar Sesión
          </Button>

          {/* <Box sx={{ textAlign: "center", mt: 3 }}>
            <Typography variant="body2" color="text.secondary">
              ¿No tenés una cuenta?{" "}
              <Link
                to="/register"
                style={{
                  textDecoration: "none",
                  color: "#1976d2",
                  fontWeight: 600,
                }}
              >
                Registrate acá
              </Link>
            </Typography>
          </Box> */}
        </form>
      </Paper>
    </Box>
  );
}
