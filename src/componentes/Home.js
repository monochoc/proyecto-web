import React, { useEffect, useState } from 'react';

const API_URL = "http://localhost:4000/api";

export const Home = () => {
  const [exposiciones, setExposiciones] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/exposiciones`)
      .then(r => r.json())
      .then(datos => setExposiciones(datos.data?.exposiciones || []))
      .catch(() => {});
  }, []);

  return (
    <main className="main-home">
      <section className="hero-home">
        <div className="hero-texto">
          <h1 className="titulo-principal">ExponT</h1>
          <h2 className="subtitulo">Exposiciones de temas tecnologicos</h2>
          <p className="hero-descripcion">
            Plataforma para registrar participantes, autenticar usuarios e inscribirlos
            en exposiciones sobre programacion, inteligencia artificial, ciencia de datos
            e infraestructura tecnologica.
          </p>
        </div>

        <div className="hero-media">
          <img
            src="/imagenes/foto1.jpg"
            alt="Personas participando en una exposicion tecnologica"
            className="hero-img"
          />
        </div>
      </section>

      <section className="seccion-tabla">
        <h2 className="titulo-seccion">Proximas exposiciones</h2>
        <div className="tabla-wrap">
          <table className="tabla-exposiciones">
            <caption className="caption-top">Calendario disponible para inscripcion</caption>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Hora</th>
                <th>Tema</th>
                <th>Expositor</th>
                <th>Plataforma</th>
              </tr>
            </thead>
            <tbody>
              {exposiciones.map((expo) => (
                <tr key={expo._id}>
                  <td>{expo.fecha}</td>
                  <td>{expo.hora}</td>
                  <td>{expo.tema}</td>
                  <td>{expo.expositor}</td>
                  <td>{expo.plataforma}</td>
                </tr>
              ))}
            </tbody>
            <caption className="caption-bottom">
              Para inscribirte debes registrarte e iniciar sesion primero.
            </caption>
          </table>
        </div>
      </section>
    </main>
  );
};
