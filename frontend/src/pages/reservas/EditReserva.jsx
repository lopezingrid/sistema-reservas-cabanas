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
  MenuItem,
} from "@mui/material";
import { useNavigate, useParams, useLocation } from "react-router-dom";

import dayjs from "dayjs";
import {
  LocalizationProvider,
  DateField,
  DateTimeField,
  DateTimePicker,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import SelectorFechas from "../../components/reservas/SelectorFechas";
import DatosHuesped from "../../components/reservas/DatosHuesped";
import DetallesAdministrativos from "../../components/reservas/DetallesAdministrativos";
import ModalConflictoFechas from "../../components/reservas/ModalConflictoFechas";

export default function EditReserva() {
  const navigate = useNavigate();
  const location = useLocation();

  const rutaOrigen = location.state?.from || "/historialReservas";

  const { id } = useParams();

  const [formData, setFormData] = useState({
    cabana: "",
    huespedNombre: "",
    cantidadHuespedes: "",
    distribucionCamas: "",
    fechaCheckIn: null,
    fechaCheckOut: null,
    estado: "pendiente de pago",
    limpiezaPrevia: "pendiente",
    notas: "",
    fechaLimitePago: null,
    ocultoEnCalendario: false,
  });
  const [cabanas, setCabanas] = useState([]);
  const [successMensaje, setSuccessMensaje] = useState({ tipo: "", texto: "" });
  const [cargando, setCargando] = useState(false);

  const [modalErrorAbierto, setModalErrorAbierto] = useState(false);
  const [mensajeErrorModal, setMensajeErrorModal] = useState("");

  const [conflictoData, setConflictoData] = useState(null);

  useEffect(() => {
    const obtenerDatosDelBackend = async () => {
      try {
        const [respuestaCabanas, respuestaReserva] = await Promise.all([
          fetch("/cabanas"),
          fetch(`/reservas/${id}`),
        ]);

        const dataCabanas = await respuestaCabanas.json();
        const dataReserva = await respuestaReserva.json();

        setCabanas(dataCabanas);

        if (respuestaReserva.ok && dataReserva) {
          const r = dataReserva.reserva || dataReserva;

          setFormData({
            cabana: r.cabana?._id || r.cabana || "",
            huespedNombre: r.huespedNombre || "",
            cantidadHuespedes: r.cantidadHuespedes || "",
            distribucionCamas: r.distribucionCamas || "",
            fechaCheckIn: r.fechaCheckIn ? dayjs(r.fechaCheckIn) : null,
            fechaCheckOut: r.fechaCheckOut ? dayjs(r.fechaCheckOut) : null,
            estado: r.estado || "pendiente de pago",
            limpiezaPrevia: r.limpiezaPrevia || "pendiente",
            notas: r.notas || "",
            fechaLimitePago: r.fechaLimitePago
              ? dayjs(r.fechaLimitePago)
              : null,
            ocultoEnCalendario: r.ocultoEnCalendario,
          });
        } else {
          setSuccessMensaje({
            tipo: "error",
            texto: "No se pudo encontrar la reserva especificada.",
          });
        }
      } catch (error) {
        console.error("Error al cargar las cabañas: ", error);
        setSuccessMensaje({
          tipo: "error",
          texto: "Error al conectar con el servidor.",
        });
      }
    };

    obtenerDatosDelBackend();
  }, [id]);

  const handleSwitchChange = (e) => {
    const nuevoEstadoOculto = e.target.checked;

    setFormData((prev) => ({
      ...prev,
      ocultoEnCalendario: nuevoEstadoOculto,
    }));
  };

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDateChange = (name, newValue) => {
    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  let fechaLimiteClean = null;
  if (formData.fechaLimitePago) {
    const d = dayjs(formData.fechaLimitePago);
    fechaLimiteClean = d.isValid() ? d.toDate().toISOString() : null;
  }

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setCargando(true);
    setSuccessMensaje({ tipo: "", texto: "" });

    // Formateamos únicamente como fecha plana YYYY-MM-DD al enviar
    const datosAEnviar = {
      ...formData,
      fechaCheckIn: formData.fechaCheckIn
        ? dayjs(formData.fechaCheckIn).format("YYYY-MM-DD")
        : null,
      fechaCheckOut: formData.fechaCheckOut
        ? dayjs(formData.fechaCheckOut).format("YYYY-MM-DD")
        : null,
      fechaLimitePago: fechaLimiteClean,
    };

    try {
      const respuesta = await fetch(`/reservas/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        // Envuelvo los datos bajo la clave "reserva" tal como lo esperaría el backend (req.body.reserva)
        body: JSON.stringify({ reserva: datosAEnviar }),
      });

      const data = await respuesta.json();

      if (respuesta.ok && data.success) {
        setSuccessMensaje({
          tipo: "success",
          texto: data.mensaje || "Reserva actualizada correctamente!",
        });

        setTimeout(() => navigate(rutaOrigen), 500);
      } else {
        setMensajeErrorModal(
          data.error || "Ocurrió un error al guardar la reserva.",
        );
        setConflictoData(data.conflicto || null);
        setModalErrorAbierto(true);
      }
    } catch (error) {
      console.error("Error enviando datos:", error);
      setSuccessMensaje({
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
          Editar Reserva
        </Typography>

        {successMensaje.texto && (
          <Alert severity={successMensaje.tipo} sx={{ mb: 3 }}>
            {successMensaje.texto}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
        >
          {/* 1. MICRO-COMPONENTE DE HUÉSPED: DATOS DEL HUESPED */}
          <DatosHuesped
            formData={formData}
            cabanas={cabanas}
            handleChange={handleChange}
          />

          {/* 2. MICRO-COMPONENTE DE FECHAS */}
          <SelectorFechas
            fechaCheckIn={formData.fechaCheckIn}
            fechaCheckOut={formData.fechaCheckOut}
            fechaLimitePago={formData.fechaLimitePago}
            handleDateChange={handleDateChange}
          />

          {/* 3. MICRO-COMPONENTE DE ADMINISTRACIÓN: ESTADO DE PAGO, LIMPIEZA, NOTAS */}
          <DetallesAdministrativos
            formData={formData}
            handleChange={handleChange}
          />

          {/* Oculto en Calendario */}
          <FormControlLabel
            control={
              <Switch
                checked={Boolean(formData.ocultoEnCalendario)}
                name="ocultoEnCalendario"
                onChange={handleSwitchChange}
                color="primary"
              />
            }
            label="Ocultar en el calendario"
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
            {cargando ? "Guardando..." : "Guardar Reserva"}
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

      {/* 👈 4. INCLUSIÓN DEL MODAL AL FINAL */}
      <ModalConflictoFechas
        open={modalErrorAbierto}
        onClose={() => setModalErrorAbierto(false)}
        mensaje={mensajeErrorModal}
        conflicto={conflictoData}
      />
    </ContenedorPrinc>
  );
}
