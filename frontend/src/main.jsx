import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

if (API_URL) {
  const fetchOriginal = window.fetch;
  window.fetch = (url, options = {}) => {
    if (typeof url === "string" && url.startsWith("/")) {
      url = `${API_URL}${url}`;
      options = {
        ...options,
        credentials: options.credentials || "include",
      };
    }
    return fetchOriginal(url, options);
  };
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
