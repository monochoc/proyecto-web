import React from "react";
import { Navigate } from "react-router-dom";

export const RutaProtegida = ({ children }) => {
    const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

    if (!usuario) {
        return <Navigate to="/" />;
    }

    return children;
};