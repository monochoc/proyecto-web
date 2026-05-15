import React, { useEffect, useState } from 'react';

const API_URL = "http://localhost:4000/api";

export const Inscripcion = () => {
    const [usuarioActivo, setUsuarioActivo] = useState(null);
    const [exposiciones, setExposiciones] = useState([]);
    const [seleccion, setSeleccion] = useState("");
    const [inscripcionActual, setInscripcionActual] = useState(null);
    const [mensaje, setMensaje] = useState("");
    const [cargando, setCargando] = useState(false);

    useEffect(() => {
        const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
        setUsuarioActivo(usuario);

        fetch(`${API_URL}/exposiciones`)
            .then(r => r.json())
            .then(datos => {
                setExposiciones(datos.data?.exposiciones || []);
            })
            .catch(err => console.error("Error fetching exposiciones:", err));

        if (usuario?._id) {
            fetch(`${API_URL}/inscripciones/mia?usuarioId=${usuario._id}`)
                .then(r => r.json())
                .then(datos => {
                    if (datos.data?.inscripcion) {
                        setInscripcionActual(datos.data.inscripcion);
                        setSeleccion(datos.data.inscripcion.exposicionId?._id || "");
                        setMensaje("Ya estas inscrito en una exposicion");
                    }
                })
                .catch(err => console.error("Error fetching inscripcion:", err));
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMensaje("");

        if (!seleccion) {
            setMensaje("Debes seleccionar una exposicion");
            return;
        }

        setCargando(true);
        try {
            const respuesta = await fetch(`${API_URL}/inscripciones`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ usuarioId: usuarioActivo._id, exposicionId: seleccion })
            });
            const datos = await respuesta.json();

            if (!respuesta.ok) {
                setMensaje(datos.message || "Error al inscribirse");
                return;
            }

            setInscripcionActual(datos.data.inscripcion);
            setMensaje("Inscripcion realizada correctamente");
            setTimeout(() => window.location.reload(), 800);
        } catch {
            setMensaje("No se pudo conectar con el servidor");
        } finally {
            setCargando(false);
        }
    };

    const eliminarInscripcion = async () => {
        setCargando(true);
        try {
            const respuesta = await fetch(`${API_URL}/inscripciones`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ usuarioId: usuarioActivo._id })
            });
            const datos = await respuesta.json();

            if (!respuesta.ok) {
                setMensaje(datos.message || "Error al eliminar");
                return;
            }

            setInscripcionActual(null);
            setSeleccion("");
            setMensaje("Inscripcion eliminada");
        } catch {
            setMensaje("No se pudo conectar con el servidor");
        } finally {
            setCargando(false);
        }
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
                        {exposiciones.map((expo) => (
                            <div className="form-check" key={expo._id}>
                                <input
                                    className="form-check-input"
                                    type="radio"
                                    name="expo"
                                    id={expo._id}
                                    checked={seleccion === expo._id}
                                    onChange={() => setSeleccion(expo._id)}
                                />
                                <label className="form-check-label" htmlFor={expo._id}>
                                    <strong>{expo.fecha}</strong> | {expo.hora} hrs
                                    {inscripcionActual?.exposicionId?._id === expo._id && (
                                        <span className="badge bg-success ms-2">Inscrito</span>
                                    )}
                                    <br />
                                    <strong>Tema:</strong> {expo.tema} <br />
                                    <strong>Expositor:</strong> {expo.expositor} <br />
                                    <strong>Plataforma:</strong> {expo.plataforma}
                                </label>
                            </div>
                        ))}

                        <div className="text-center mb-3 mt-3">
                            {mensaje && (
                                <span className={
                                    mensaje.includes("eliminada") ? "text-danger"
                                    : mensaje.includes("Ya estas") ? "text-info"
                                    : mensaje.includes("Error") || mensaje.includes("servidor") ? "text-danger"
                                    : "text-success"
                                }>
                                    {mensaje}
                                </span>
                            )}
                        </div>

                        <div className="text-center">
                            {!inscripcionActual && (
                                <button type="submit" className="btn btn-primary me-2" disabled={cargando}>
                                    {cargando ? "Inscribiendo..." : "Inscribirse"}
                                </button>
                            )}
                            {inscripcionActual && (
                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={eliminarInscripcion}
                                    disabled={cargando || seleccion !== inscripcionActual?.exposicionId?._id}
                                >
                                    {cargando ? "Eliminando..." : "Eliminar inscripcion"}
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

