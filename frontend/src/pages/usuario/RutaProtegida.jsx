import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { Box, CircularProgress } from "@mui/material";

export default function RutaProtegida({ children }) {
  return children;
}
