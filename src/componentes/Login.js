import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = "http://localhost:4000/api";

export const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [clave, setClave] = useState("");
    const [mostrarClave, setMostrarClave] = useState(false);
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setCargando(true);

        try {
            const respuesta = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: email.trim(), clave: clave.trim() })
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                setError(datos.message || "Email o clave incorrectos");
                return;
            }

            localStorage.setItem("usuarioActivo", JSON.stringify(datos.data.usuario));
            window.dispatchEvent(new Event("usuario-cambio"));
            navigate("/inscripcion");
        } catch (err) {
            setError("No se pudo conectar con el servidor.");
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="page-form page-login">
            <div className="container-principal">
                <h1 className="page-title">Autenticacion</h1>
                <h2 className="page-subtitle">Ingresa a tu cuenta</h2>

                <div className="form-container">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label" htmlFor="login-email">Correo Electronico</label>
                            <input
                                type="email"
                                id="login-email"
                                className="form-control"
                                placeholder="Ej: usuario@correo.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label" htmlFor="login-clave">Clave</label>
                            <input
                                type={mostrarClave ? "text" : "password"}
                                id="login-clave"
                                className="form-control"
                                placeholder="Ingrese su clave de 8 caracteres"
                                value={clave}
                                onChange={(e) => setClave(e.target.value)}
                                maxLength="8"
                                minLength="8"
                                required
                            />
                        </div>

                        <div className="form-check mb-3">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id="mostrar-clave"
                                checked={mostrarClave}
                                onChange={() => setMostrarClave(!mostrarClave)}
                            />
                            <label className="form-check-label" htmlFor="mostrar-clave">
                                Mostrar clave
                            </label>
                        </div>

                        {error && (
                            <div className="text-danger text-center mb-3">
                                {error}
                            </div>
                        )}

                        <div className="text-center">
                            <button type="submit" className="btn btn-primary me-2" disabled={cargando}>
                                {cargando ? "Ingresando..." : "Ingresar"}
                            </button>

                            <button
                                type="reset"
                                className="btn btn-outline-secondary"
                                onClick={() => {
                                    setEmail("");
                                    setClave("");
                                    setError(false);
                                }}
                            >
                                Limpiar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
