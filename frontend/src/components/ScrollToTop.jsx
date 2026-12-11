import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Hace scroll al tope de la página cada vez que cambia la ruta (pathname)
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // No renderiza nada en el DOM
}
