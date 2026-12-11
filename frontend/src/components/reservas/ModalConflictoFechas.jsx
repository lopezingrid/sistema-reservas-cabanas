import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";
import EventBusyIcon from "@mui/icons-material/EventBusy";

export default function ModalConflictoFechas({
  open,
  onClose,
  mensaje,
  conflicto,
}) {
  // Normalización de claves según lo que envíe la API
  const huesped = conflicto?.huespedNombre || conflicto?.huesped;
  const fechaIn = conflicto?.fechaIn || conflicto?.checkIn;
  const fechaOut = conflicto?.fechaOut || conflicto?.checkOut;

  // Parser de respaldo si solo llega la cadena 'mensaje' sin objeto conflicto
  const renderMensajeConNegrita = (txt) => {
    if (!txt) return null;
    const regex =
      /(a nombre de\s+)(.+?)(\s+desde el\s+)(.+?)(\s+hasta el\s+)(.+?)(\.)/i;
    const match = txt.match(regex);

    if (match) {
      const [, , nombre, , fIn, , fOut, sufijo] = match;
      return (
        <>
          ¡Fechas no disponibles! Ya existe una reserva a nombre de{" "}
          <Box component="span" sx={{ fontWeight: 700, color: "#1c2434" }}>
            {nombre}
          </Box>{" "}
          desde el{" "}
          <Box component="span" sx={{ fontWeight: 700, color: "#1c2434" }}>
            {fIn}
          </Box>{" "}
          hasta el{" "}
          <Box component="span" sx={{ fontWeight: 700, color: "#1c2434" }}>
            {fOut}
          </Box>
          {sufijo}
        </>
      );
    }

    return txt;
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 3, p: 1 },
      }}
    >
      <DialogTitle sx={{ textAlign: "center", pt: 3, pb: 1 }}>
        <Box
          sx={{
            width: 60,
            height: 60,
            borderRadius: "50%",
            backgroundColor: "#fef2f2",
            color: "#ef4444",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 1.5,
          }}
        >
          <EventBusyIcon sx={{ fontSize: 32 }} />
        </Box>
        <Typography variant="h6" fontWeight={800} color="#1c2434">
          Fechas No Disponibles
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ textAlign: "center", px: 3 }}>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ lineHeight: 1.6 }}
        >
          {huesped && fechaIn && fechaOut ? (
            <>
              ¡Fechas no disponibles! Ya existe una reserva a nombre de{" "}
              <Box component="span" sx={{ fontWeight: 700, color: "#1c2434" }}>
                {huesped}
              </Box>{" "}
              desde el{" "}
              <Box component="span" sx={{ fontWeight: 700, color: "#1c2434" }}>
                {fechaIn}
              </Box>{" "}
              hasta el{" "}
              <Box component="span" sx={{ fontWeight: 700, color: "#1c2434" }}>
                {fechaOut}
              </Box>
              .
            </>
          ) : (
            renderMensajeConNegrita(mensaje)
          )}
        </Typography>
      </DialogContent>

      <DialogActions sx={{ justifyContent: "center", pb: 3, px: 3 }}>
        <Button
          onClick={onClose}
          variant="contained"
          fullWidth
          disableElevation
          sx={{
            py: 1.2,
            borderRadius: 2,
            fontWeight: 700,
            backgroundColor: "#525459",
            "&:hover": { backgroundColor: "#3a3d44" },
          }}
        >
          Entendido, cambiar fechas
        </Button>
      </DialogActions>
    </Dialog>
  );
}
