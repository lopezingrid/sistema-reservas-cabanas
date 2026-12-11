import dayjs from "dayjs";
import utc from "dayjs/plugin/utc"; // Importamos el plugin de UTC

// Activamos el plugin para que dayjs entienda zonas horarias
dayjs.extend(utc);

// Formatea fechas a DD/MM/YYYY
export const formatearFecha = (fecha) => {
  if (!fecha) return "";

  // Usamos dayjs.utc() para asegurarnos de que no reste horas por estar en Argentina
  return dayjs.utc(fecha).format("DD/MM/YYYY");
};

// Calcula si faltan o pasaron X horas respecto a la fecha límite
export const calcularDetalleHoras = (fechaLimite) => {
  if (!fechaLimite) return "";

  // dayjs() equivale a new Date() (el momento actual)
  const ahora = dayjs();
  const limite = dayjs(fechaLimite);

  // dayjs tiene un método espectacular para sacar la diferencia en milisegundos
  const diferenciaMs = limite.diff(ahora);
  const diferenciaHoras = Math.floor(diferenciaMs / (1000 * 60 * 60));

  if (diferenciaMs > 0) {
    // SI AUN NO VENCIÓ
    let textoFalta;

    if (diferenciaHoras > 24) {
      // Faltan más de 24 horas (mostrar días + horas)
      const dias = Math.floor(diferenciaHoras / 24);
      const horasRestantes = diferenciaHoras % 24;
      const textoDias = dias === 1 ? "1 día" : `${dias} días`;
      textoFalta = `${textoDias} ${horasRestantes}hs`;
    } else {
      // Faltan menos de 24 horas (mostrar horas + minutos)
      const minutos = Math.floor(
        (diferenciaMs % (1000 * 60 * 60)) / (1000 * 60),
      );
      textoFalta = `${diferenciaHoras}hs ${minutos}mins`;
    }
    return `Vence en ${textoFalta}`;
  } else {
    // YA VENCIÓ
    const msPasados = Math.abs(diferenciaMs);
    const horasPasadas = Math.abs(diferenciaHoras);
    let textoTranscurrido;

    if (horasPasadas > 24) {
      // Faltan más de 24 horas (mostrar días + horas)
      const dias = Math.floor(horasPasadas / 24);
      const horasRestantes = horasPasadas % 24;
      const textoDias = dias === 1 ? "1 día" : `${dias} días`;
      textoTranscurrido = `${textoDias} ${horasRestantes}hs`;
    } else {
      // Venció hace menos de 24 horas (mostrar horas + minutos)
      const minutosPasados = Math.floor(
        (msPasados % (1000 * 60 * 60)) / (1000 * 60),
      );

      if (horasPasadas === 0) {
        textoTranscurrido = `${minutosPasados}mins`;
      } else {
        textoTranscurrido = `${horasPasadas}hs ${minutosPasados}mins`;
      }
    }
    return `Venció hace ${textoTranscurrido}`;
  }
};
