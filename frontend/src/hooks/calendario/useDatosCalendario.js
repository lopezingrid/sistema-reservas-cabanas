import { useState, useEffect } from "react";

export const useDatosCalendario = () => {
  const [cabanas, setCabanas] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Función asíncrona para traer los datos
    const obtenerDatosDelBackend = async () => {
      try {
        // Pedimos las cabañas al backend
        const respuestaCabanas = await fetch("/api/cabanasCalendario");

        const dataCabanas = await respuestaCabanas.json();

        // Pedimos las reservas al backend
        const respuestaReservas = await fetch("/api/reservasCalendario");
        const dataReservas = await respuestaReservas.json();

        // Guardamos los datos en los estados de React
        setCabanas(dataCabanas);
        setReservas(dataReservas);
      } catch (error) {
        console.error("Error al traer los datos:", error);
      } finally {
        setCargando(false); // Apagamos el estado de carga
      }
    };

    obtenerDatosDelBackend();
  }, []);

  return { cabanas, reservas, setReservas, cargando };
};
