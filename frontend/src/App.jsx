import { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CssBaseline from "@mui/material/CssBaseline";

// Importo el contexto y el patovica
import { AuthProvider } from "./context/AuthContext";
import RutaProtegida from "./pages/usuario/RutaProtegida";

import Login from "./pages/usuario/Login";
import Register from "./pages/usuario/Register";

import Dashboard from "./pages/inicio/Dashboard";
import Calendario from "./pages/calendario/Calendario";

import IndexCabanas from "./pages/cabanas/IndexCabanas";
import NewCabana from "./pages/cabanas/NewCabana";
import EditCabana from "./pages/cabanas/EditCabana";

import HistorialReservas from "./pages/reservas/HistorialReservas";
import NewReserva from "./pages/reservas/NewReserva";
import EditReserva from "./pages/reservas/EditReserva";

import Navbar from "./components/layout/Navbar";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <CssBaseline />
        <Navbar />
        <ScrollToTop />
        <Routes>
          {/* RUTAS PÚBLICAS */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* RUTAS PRIVADAS */}
          <Route
            path="/"
            element={
              <RutaProtegida>
                <Dashboard />
              </RutaProtegida>
            }
          />
          <Route 
            path="/calendario"
            element={
              <RutaProtegida>
                <Calendario />
              </RutaProtegida>
            }
          />

          <Route
            path="/historialReservas"
            element={
              <RutaProtegida>
                <HistorialReservas />
              </RutaProtegida>
            }
          />
          <Route
            path="/reservas/new"
            element={
              <RutaProtegida>
                <NewReserva />
              </RutaProtegida>
            }
          />
          <Route
            path="/reservas/:id/edit"
            element={
              <RutaProtegida>
                <EditReserva />
              </RutaProtegida>
            }
          />

          <Route
            path="/cabanas"
            element={
              <RutaProtegida>
                <IndexCabanas />
              </RutaProtegida>
            }
          />
          <Route
            path="/cabanas/new"
            element={
              <RutaProtegida>
                <NewCabana />
              </RutaProtegida>
            }
          />
          <Route
            path="/cabanas/:id/edit"
            element={
              <RutaProtegida>
                <EditCabana />
              </RutaProtegida>
            }
          />

          {/* RUTA COMODÍN: Si escribe cualquier cosa en la url, va al inicio */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
