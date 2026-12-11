import {
  Box,
  Typography,
  Grid,
  Paper,
  Chip,
  LinearProgress,
  Divider,
  Button,
  Modal,
} from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import CleaningServicesIcon from "@mui/icons-material/CleaningServices";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import { useState } from "react";

import BloqueInferiorIndividual from "./BloqueInferiorIndividual";
import ModalDetalleReserva from "./ModalDetalleReserva";

export default function GrillaInferior2x2({ datos, onReservaActualizada }) {
  // 1. Creamos el estado para guardar la reserva clickeada
  const [reservaModal, setReservaModal] = useState(null);
  const [origenModal, setOrigenModal] = useState(null);

  // 2. Funcion que se le pasa a los bloques del dashboard
  const abrirModal = (reserva, origen) => {
    setReservaModal(reserva);
    setOrigenModal(origen);
  };

  // Función auxiliar para filtrar reservas visibles
  const filtrarVisiblesEnCalendario = (lista = []) =>
    lista.filter((reserva) => !reserva.ocultoEnCalendario);

  const checkInsHoy = filtrarVisiblesEnCalendario(datos.checkInsHoy);
  const checkOutsHoy = filtrarVisiblesEnCalendario(datos.checkOutsHoy);
  const limpiezasPendientes = filtrarVisiblesEnCalendario(
    datos.reservasParaLimpiar,
  );
  const pagosProximosAVencer = filtrarVisiblesEnCalendario(
    datos.pagosVencenHoy,
  );

  const checkInsColores = {
    bloque: { backgroundColor: "#e8f8f2" },
    border: { color: "#a7f3d0" },
    icono: { backgroundColor: "#0f9f6e" },
    texto1: { color: "#065f46" },
    texto2: { color: "#047857" },
  };
  const checkOutsColores = {
    bloque: { backgroundColor: "#fff7ed" },
    border: { color: "#ffedd5" },
    icono: { backgroundColor: "#ea580c" },
    texto1: { color: "#9a3412" },
    texto2: { color: "#c2410c" },
  };

  const limpiezaColores = {
    bloque: { backgroundColor: "#f3f0ff" },
    border: { color: "#e9d5ff" },
    icono: { backgroundColor: "#7e22ce" },
    texto1: { color: "#581c87" },
    texto2: { color: "#7e22ce" },
  };

  const plazosPagoColores = {
    bloque: { backgroundColor: "#fff1f2" },
    border: { color: "#fecdd3" },
    icono: { backgroundColor: "#dc2626" },
    texto1: { color: "#991b1b" },
    texto2: { color: "#b91c1c" },
  };

  return (
    <>
      <Grid container spacing={3} sx={{ width: "100%" }}>
        {/* 1. CheckIns del día */}
        <BloqueInferiorIndividual
          onClickReserva={(reserva) => abrirModal(reserva, "checkin")}
          titulo="Check-Ins del día"
          subtitulo="ingresos"
          datos={checkInsColores}
          lista={checkInsHoy}
        />

        {/* 2. Check Outs del día */}
        <BloqueInferiorIndividual
          onClickReserva={(reserva) => abrirModal(reserva, "checkout")}
          titulo="Check-Outs del día"
          subtitulo="salidas"
          datos={checkOutsColores}
          lista={checkOutsHoy}
        />
        {/* 3. Limpiezas por Preparar */}
        <BloqueInferiorIndividual
          onClickReserva={(reserva) => abrirModal(reserva, "limpieza")}
          titulo="Limpiezas por preparar"
          subtitulo="cabañas a preparar"
          datos={limpiezaColores}
          lista={limpiezasPendientes}
        />
        {/* 4. Plazos de Pago próximos a vencer */}
        <BloqueInferiorIndividual
          onClickReserva={(reserva) => abrirModal(reserva, "pago")}
          titulo="Plazos de Pago próximos a vencer"
          subtitulo="reservas"
          datos={plazosPagoColores}
          lista={pagosProximosAVencer}
          esPlazoPago={true}
        />
      </Grid>

      <ModalDetalleReserva
        reservaSeleccionada={reservaModal}
        setReservaSeleccionada={setReservaModal}
        onReservaActualizada={onReservaActualizada}
        origen={origenModal}
      />
    </>
  );
}
