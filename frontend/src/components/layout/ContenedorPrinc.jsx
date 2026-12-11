import { Container, Box } from "@mui/material";

export default function ContenedorPrinc({ children }) {
  return (
    // 1. Este Box exterior NO tiene límite de ancho. Ocupa el 100% de la pantalla y le da el fondo.
    <Box sx={{ bgcolor: "#fbfbfb", minHeight: "100vh", width: "100%", pb: 5 }}>
      {/* 2. El Container centra tu contenido y le pone el límite de 1350px */}
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "85%",
          py: { xs: 2, md: 4 }, // Márgenes arriba y abajo, responsivos
        }}
      >
        {children}
      </Container>
    </Box>
  );
}
