import { useState, useRef, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import resourceTimelinePlugin from "@fullcalendar/resource-timeline";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Box, Paper, Typography, CircularProgress } from "@mui/material";

import ContenedorPrinc from "../../components/layout/ContenedorPrinc";
import "./Calendario.css";
import { useNavigate, useLocation } from "react-router-dom";
import ModalReserva from "../../components/calendario/ModalReserva";
import ToolbarCalendario from "../../components/calendario/ToolbarCalendario";
import { useDatosCalendario } from "../../hooks/calendario/useDatosCalendario";

export default function Calendario() {
  const navigate = useNavigate();
  const location = useLocation();

  const calendarRef = useRef(null);
  const [tituloMes, setTituloMes] = useState("");
  const [filtroCabana, setFiltroCabana] = useState("all");

  const { cabanas, reservas, setReservas, cargando } = useDatosCalendario();

  const [reservaSeleccionada, setReservaSeleccionada] = useState(null);

  const reservasFiltradas =
    filtroCabana === "all"
      ? reservas
      : (reservas || []).filter((r) => r.resourceId === filtroCabana);

  const handlePrev = () => calendarRef.current.getApi().prev();
  const handleNext = () => calendarRef.current.getApi().next();
  const handleDatesSet = (info) => setTituloMes(info.view.title);

  const handleFiltroChange = (e) => {
    const valor = e.target.value;
    setFiltroCabana(valor);

    const calendarApi = calendarRef.current.getApi();
    if (valor === "all") {
      calendarApi.changeView("resourceTimelineMonth");
    } else {
      calendarApi.changeView("dayGridMonth");
    }
  };

  const handleEventClick = (info) => {
    const idReserva = info.event.id;
    const reservaEncontrada = reservas.find(
      (r) => (r._id || r.id) === idReserva,
    );

    if (reservaEncontrada) {
      const r = reservaEncontrada;

      setReservaSeleccionada({
        _id: r.id || r._id,
        cabana: r.resourceId || r.cabanaId,
        cabanaNombre: r.extendedProps?.cabanaNombre,
        huespedNombre: r.extendedProps?.huespedNombre,
        cantidadHuespedes: r.extendedProps?.cantidadHuespedes || 1,
        distribucionCamas: r.extendedProps?.distribucionCamas,
        // Usamos las fechas reales provenientes de extendedProps
        fechaCheckIn: r.extendedProps?.fechaCheckIn || r.start,
        fechaCheckOut: r.extendedProps?.fechaCheckOut, // 👈 Se asigna la fecha exacta sin el +1 de FullCalendar
        start: r.start,
        end: r.end,
        estado: r.extendedProps?.estado,
        limpiezaPrevia: r.extendedProps?.limpiezaPrevia,
        notas: r.extendedProps?.notas,
        fechaLimitePago: r.extendedProps?.fechaLimitePago,
        extendedProps: r.extendedProps,
      });
    }
  };

  return (
    <ContenedorPrinc>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h3"
          sx={{ fontWeight: 700, color: "#0f172a", mb: 1 }}
        >
          Calendario
        </Typography>
        <Typography variant="body2" sx={{ color: "#475569", fontWeight: 500 }}>
          Gestioná las ocupaciones globales o filtrá por unidad en tiempo real
        </Typography>
      </Box>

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
            Cargando reservas y cabañas...
          </Typography>
        </Box>
      ) : (
        <Paper
          sx={{
            borderRadius: 3,
            border: "1px solid #e2e8f0",
            boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
            overflow: "hidden",
            p: 3,
            bgcolor: "#ffffff",
          }}
        >
          <ToolbarCalendario
            handlePrev={handlePrev}
            handleNext={handleNext}
            tituloMes={tituloMes}
            filtroCabana={filtroCabana}
            handleFiltroChange={handleFiltroChange}
            cabanas={cabanas}
          />

          <Box className="custom-calendar-container">
            <FullCalendar
              displayEventTime={false}
              ref={calendarRef}
              plugins={[
                resourceTimelinePlugin,
                dayGridPlugin,
                interactionPlugin,
              ]}
              initialView="resourceTimelineMonth"
              locale="es"
              schedulerLicenseKey="CC-Attribution-NonCommercial-NoDerivatives"
              headerToolbar={false}
              resources={cabanas}
              events={reservasFiltradas}
              eventClick={handleEventClick}
              datesSet={handleDatesSet}
              resourceAreaWidth="220px"
              resourceAreaHeaderContent="Cabañas"
              slotMinWidth={40}
              height="auto"
              contentHeight={500}
              slotLabelFormat={{ day: "numeric" }}
            />
          </Box>
        </Paper>
      )}

      <ModalReserva
        reservaSeleccionada={reservaSeleccionada}
        setReservaSeleccionada={setReservaSeleccionada}
        setReservas={setReservas}
        location={location}
      />
    </ContenedorPrinc>
  );
}
