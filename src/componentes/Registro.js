import React, { useState } from 'react';
import confetti from 'canvas-confetti';

export const Registro = () => {
    const [form, setForm] = useState({
        nombre: "",
        apellido: "",
        nacionalidad: "",
        dni: "",
        email: "",
        clave: "",
        repetirClave: ""
    });

    const [temas, setTemas] = useState({
        prog: false,
        ia: false,
        data: false,
        infra: false,
        bd: false,
        otros: false
    });

    const [otrosTexto, setOtrosTexto] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleCheckbox = (e) => {
        const { id, checked } = e.target;

        setTemas({
            ...temas,
            [id]: checked
        });

        if (id === "otros" && !checked) {
            setOtrosTexto("");
        }
    };

    const lanzarConfeti = () => {
        confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.6 }
        });

        confetti({
            particleCount: 80,
            angle: 60,
            spread: 70,
            origin: { x: 0, y: 0.7 }
        });

        confetti({
            particleCount: 80,
            angle: 120,
            spread: 70,
            origin: { x: 1, y: 0.7 }
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const emailNormalizado = form.email.trim().toLowerCase();
        const algunoSeleccionado = Object.values(temas).some((valor) => valor === true);

        if (!algunoSeleccionado) {
            alert("Debes seleccionar al menos un tema de interes");
            return;
        }

        if (temas.otros && otrosTexto.trim() === "") {
            alert("Debes especificar el tema en Otros");
            return;
        }

        if (form.clave !== form.repetirClave) {
            alert("Las claves no coinciden");
            return;
        }

        if (form.clave.length !== 8) {
            alert("La clave debe tener exactamente 8 caracteres");
            return;
        }

        const usuario = {
            nombre: form.nombre.trim(),
            apellido: form.apellido.trim(),
            nacionalidad: form.nacionalidad.trim(),
            dni: form.dni.trim(),
            email: emailNormalizado,
            clave: form.clave,
            temas: temas,
            otros: otrosTexto.trim()
        };

        let usuarios = JSON.parse(localStorage.getItem("usuarios"));

        if (Array.isArray(usuarios)) {
            const existe = usuarios.some((u) => u.email === emailNormalizado);

            if (existe) {
                alert("Este correo ya esta registrado");
                return;
            }
        }

        if (Array.isArray(usuarios)) {
            usuarios.push(usuario);
        } else {
            usuarios = [usuario];
        }

      localStorage.setItem("usuarios", JSON.stringify(usuarios));
      lanzarConfeti();
      alert("Formulario enviado correctamente");
      limpiarFormulario();
      
    };

    const limpiarFormulario = () => {
        setForm({
            nombre: "",
            apellido: "",
            nacionalidad: "",
            dni: "",
            email: "",
            clave: "",
            repetirClave: ""
        });

        setTemas({
            prog: false,
            ia: false,
            data: false,
            infra: false,
            bd: false,
            otros: false
        });

        setOtrosTexto("");
    };

    return (
        <div className="page-form page-register">
            <div className="container-principal">
                <h1 className="page-title">Registro de Usuario</h1>
                <h2 className="page-subtitle">Completa tus datos para crear tu cuenta</h2>

                <div className="form-container">
                    <form onSubmit={handleSubmit}>
                        <div className="row mb-3">
                            <div className="col-md-6">
                                <label className="form-label" htmlFor="nombre">Nombre</label>
                                <input
                                    type="text"
                                    id="nombre"
                                    name="nombre"
                                    className="form-control"
                                    value={form.nombre}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label" htmlFor="apellido">Apellido</label>
                                <input
                                    type="text"
                                    id="apellido"
                                    name="apellido"
                                    className="form-control"
                                    value={form.apellido}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label" htmlFor="nacionalidad">Nacionalidad</label>
                            <input
                                type="text"
                                id="nacionalidad"
                                name="nacionalidad"
                                className="form-control"
                                value={form.nacionalidad}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label" htmlFor="dni">DNI</label>
                            <input
                                type="text"
                                id="dni"
                                name="dni"
                                className="form-control"
                                value={form.dni}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label" htmlFor="email">Correo Electronico</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="form-control"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label" htmlFor="clave">Clave</label>
                            <input
                                type="password"
                                id="clave"
                                name="clave"
                                className="form-control"
                                value={form.clave}
                                onChange={handleChange}
                                maxLength="8"
                                minLength="8"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label" htmlFor="repetirClave">Repetir Clave</label>
                            <input
                                type="password"
                                id="repetirClave"
                                name="repetirClave"
                                className="form-control"
                                value={form.repetirClave}
                                onChange={handleChange}
                                maxLength="8"
                                minLength="8"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Temas de interes</label>

                            {["prog", "ia", "data", "infra", "bd", "otros"].map((t) => (
                                <div className="form-check" key={t}>
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        id={t}
                                        checked={temas[t]}
                                        onChange={handleCheckbox}
                                    />
                                    <label className="form-check-label" htmlFor={t}>
                                        {t === "prog" && "Programacion"}
                                        {t === "ia" && "Inteligencia Artificial"}
                                        {t === "data" && "Ciencia de Datos"}
                                        {t === "infra" && "Infraestructura TI"}
                                        {t === "bd" && "Bases de Datos"}
                                        {t === "otros" && "Otros"}
                                    </label>
                                </div>
                            ))}

                            <input
                                type="text"
                                className="form-control mt-2"
                                placeholder="Especifique otros temas"
                                value={otrosTexto}
                                onChange={(e) => setOtrosTexto(e.target.value)}
                                disabled={!temas.otros}
                            />
                        </div>

                        <div className="text-center mt-4">
                            <button type="submit" className="btn btn-primary me-2">
                                Enviar
                            </button>

                            <button type="button" className="btn btn-outline-secondary" onClick={limpiarFormulario}>
                                Limpiar
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
