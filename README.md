# Sistema de Reservas de Cabañas

Aplicación web que armé para administrar las reservas y el movimiento diario de un complejo de cabañas.

El proyecto incluye la lógica de registro e inicio de sesión, pero dejé las rutas abiertas para que se pueda entrar y recorrer todo sin necesidad de crear una cuenta.

## Qué se puede hacer

Desde la barra de navegación se accede a las 4 secciones principales:

- **Dashboard:** Muestra el porcentaje de ocupación de hoy, cuántas personas hay alojadas y la agenda de mañana (ingresos y egresos). Abajo tiene 4 recuadros más: check-ins del día, check-outs del día, limpiezas a preparar y pagos que están por vencer. Al hacer clic en cualquiera se abre una ventana con las reservas correspondientes, y al tocar una reserva se abre otra con el detalle completo.
- **Calendario:** Muestra de forma visual qué cabañas están ocupadas y cuáles libres. Cuando se agrega, edita o cancela una reserva, el calendario se actualiza solo en tiempo real (usando Socket.io).
- **Historial de reservas:** Lista todas las reservas cargadas. Permite elegir cuántas ver por página, ver el detalle de cada una y crear, editar o eliminar reservas (validando que no se superpongan las fechas).
- **Cabañas:** Permite cargar las cabañas del complejo con su capacidad y datos, además de editarlas o eliminarlas.

En el backend también hay una tarea programada con `node-cron` que revisa las reservas pendientes de pago cuya fecha límite ya venció y las cancela automáticamente.

## Tecnologías que usé

- **Frontend:** React, Vite, Material UI y Axios.
- **Backend:** Node.js, Express, Socket.io y node-cron.
- **Base de datos:** MongoDB (con Mongoose).

## Cómo correrlo en local

Necesitás tener instalado Node.js y MongoDB corriendo en tu PC (o usar una base de datos en MongoDB Atlas).

1. Cloná el repositorio:

```bash
git clone https://github.com/lopezingrid/sistema-reservas-cabanas.git
cd sistema-reservas-cabanas
```

2. Instalá las dependencias del backend y del frontend:

```bash
npm install
cd frontend
npm install
cd ..
```

3. (Opcional) Por defecto se conecta a `mongodb://127.0.0.1:27017/tierrasurena` en el puerto `3000`. Si querés cambiarlo, creá un archivo `.env` en la carpeta principal con:

```env
DB_URL=tu_url_de_mongodb
COOKIE_SECRET=tu_clave_secreta
PORT=3000
```

4. Abrí dos terminales en simultáneo para levantar el servidor y el frontend:

```bash
# Terminal 1 (carpeta principal)
node app.js
```

```bash
# Terminal 2 (carpeta frontend)
cd frontend
npm run dev
```

Abrí `http://localhost:5173` en el navegador.
