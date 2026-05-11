import React, { useEffect, useState } from 'react';

export const Inscripcion = () => {
    const [usuarioActivo, setUsuarioActivo] = useState(null);
    const [seleccion, setSeleccion] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [inscripciones, setInscripciones] = useState({});

    useEffect(() => {
        const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
        const guardadas = JSON.parse(localStorage.getItem("inscripciones")) || {};

        setUsuarioActivo(usuario);
        setInscripciones(guardadas);

        if (usuario?.email && guardadas[usuario.email]) {
            setSeleccion(guardadas[usuario.email]);
            setMensaje("Ya estas inscrito en una exposicion");
        }
    }, []);

    const handleChange = (e) => {
        setSeleccion(e.target.id);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!usuarioActivo) {
            alert("Debes iniciar sesion para inscribirte");
            return;
        }

        if (!seleccion) {
            alert("Debes seleccionar una exposicion");
            return;
        }

        const actualizadas = {
            ...inscripciones,
            [usuarioActivo.email]: seleccion
        };

        localStorage.setItem("inscripciones", JSON.stringify(actualizadas));
        setInscripciones(actualizadas);
        setMensaje("Inscripcion realizada correctamente");
    };

    const eliminarInscripcion = () => {
        if (!usuarioActivo?.email) {
            return;
        }

        const actualizadas = { ...inscripciones };
        delete actualizadas[usuarioActivo.email];

        localStorage.setItem("inscripciones", JSON.stringify(actualizadas));
        setInscripciones(actualizadas);
        setSeleccion("");
        setMensaje("Inscripcion eliminada");
    };

    if (!usuarioActivo) {
        return (
            <div className="container-principal">
                <h1 className="page-title">Acceso denegado</h1>
                <p>Debes iniciar sesion para ver esta pagina.</p>
            </div>
        );
    }

    return (
        <div className="page-form page-enroll">
            <div className="container-principal">
                <h1 className="page-title">Inscripcion a Exposiciones</h1>
                <h2 className="page-subtitle">Selecciona una exposicion</h2>
                <p className="welcome-user">
                    Usuario activo: <strong>{usuarioActivo.nombre} {usuarioActivo.apellido}</strong>
                </p>

                <div className="form-container">
                    <form onSubmit={handleSubmit}>
                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="expo"
                                id="expo1"
                                checked={seleccion === "expo1"}
                                onChange={handleChange}
                            />
                            <label className="form-check-label" htmlFor="expo1">
                                <strong>01-09-2026</strong> | 10:00 hrs <br />
                                <strong>Tema:</strong> Introduccion a la Inteligencia Artificial <br />
                                <strong>Expositor:</strong> Rodrigo Caballero <br />
                                <strong>Plataforma:</strong> Zoom
                            </label>
                        </div>

                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="expo"
                                id="expo2"
                                checked={seleccion === "expo2"}
                                onChange={handleChange}
                            />
                            <label className="form-check-label" htmlFor="expo2">
                                <strong>08-09-2026</strong> | 15:00 hrs <br />
                                <strong>Tema:</strong> Introduccion a la Ciencia de Datos <br />
                                <strong>Expositor:</strong> Mario Rojas <br />
                                <strong>Plataforma:</strong> Microsoft Teams
                            </label>
                        </div>

                        <div className="form-check">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="expo"
                                id="expo3"
                                checked={seleccion === "expo3"}
                                onChange={handleChange}
                            />
                            <label className="form-check-label" htmlFor="expo3">
                                <strong>15-09-2026</strong> | 18:00 hrs <br />
                                <strong>Tema:</strong> Google Colab con Python <br />
                                <strong>Expositor:</strong> Gerardo Alvarez <br />
                                <strong>Plataforma:</strong> Google Meet
                            </label>
                        </div>

                        <div className="form-check mb-3">
                            <input
                                className="form-check-input"
                                type="radio"
                                name="expo"
                                id="expo4"
                                checked={seleccion === "expo4"}
                                onChange={handleChange}
                            />
                            <label className="form-check-label" htmlFor="expo4">
                                <strong>22-09-2026</strong> | 09:00 hrs <br />
                                <strong>Tema:</strong> Posit Cloud con R <br />
                                <strong>Expositor:</strong> Josefa Miranda <br />
                                <strong>Plataforma:</strong> Zoom
                            </label>
                        </div>

                        <div className="text-center mb-3">
                            {mensaje && (
                                <span
                                    className={
                                        mensaje.includes("eliminada")
                                            ? "text-danger"
                                            : mensaje.includes("Ya estas")
                                                ? "text-info"
                                                : "text-success"
                                    }
                                >
                                    {mensaje}
                                </span>
                            )}
                        </div>

                        <div className="text-center">
                            <button type="submit" className="btn btn-primary me-2">
                                Inscribirse
                            </button>

                            <button
                                type="button"
                                className="btn btn-danger"
                                onClick={eliminarInscripcion}
                            >
                                Eliminar inscripcion
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
