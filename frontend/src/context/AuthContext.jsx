/* eslint-disable react-refresh/only-export-components */

import { useState, useEffect, createContext, useContext } from "react";
import { api } from "../api/axios";

// Creamos el contexto (la memoria global)
export const AuthContext = createContext();

// Creamos el proveedor que va a envolver a nuestra aplicación
export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Apenas carga la página, le preguntamos al backend si la cookie de sesión existe
  useEffect(() => {
    const verificarSesion = async () => {
      try {
        const respuesta = await api.get("/usuario/check");
        setUsuario(respuesta.data.usuario);
      } catch (error) {
        // Si responde con error (ej. 401), asumimos que no hay sesión iniciada
        setUsuario(null);
      } finally {
        setCargando(false);
      }
    };

    verificarSesion();
  }, []);

  return (
    <AuthContext.Provider value={{ usuario, setUsuario, cargando }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personalizado para "enchufar" cualquier pantalla a esta memoria
export const useAuth = () => {
  return useContext(AuthContext);
};
