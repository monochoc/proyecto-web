import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [clave, setClave] = useState("");
    const [mostrarClave, setMostrarClave] = useState(false);
    const [error, setError] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        const usuarioEncontrado = usuarios.find(
            (u) =>
                u.email.trim().toLowerCase() === email.trim().toLowerCase() &&
                u.clave === clave.trim()
        );

        if (usuarioEncontrado) {
            localStorage.setItem("usuarioActivo", JSON.stringify(usuarioEncontrado));
            window.dispatchEvent(new Event("usuario-cambio"));
            setError(false);
            alert("Ingreso exitoso");
            navigate("/inscripcion");
            return;
        }

        setError(true);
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
                                Email o clave incorrectos
                            </div>
                        )}

                        <div className="text-center">
                            <button type="submit" className="btn btn-primary me-2">
                                Ingresar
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
