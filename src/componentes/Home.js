import React from 'react';

export const Home = () => {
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
              <tr>
                <td>01-09-2026</td>
                <td>10:00</td>
                <td>Introduccion a la Inteligencia Artificial</td>
                <td>Rodrigo Caballero</td>
                <td>Zoom</td>
              </tr>
              <tr>
                <td>08-09-2026</td>
                <td>15:00</td>
                <td>Introduccion a la Ciencia de Datos</td>
                <td>Mario Rojas</td>
                <td>Microsoft Teams</td>
              </tr>
              <tr>
                <td>15-09-2026</td>
                <td>18:00</td>
                <td>Google Colab con Python</td>
                <td>Gerardo Alvarez</td>
                <td>Google Meet</td>
              </tr>
              <tr>
                <td>22-09-2026</td>
                <td>09:00</td>
                <td>Posit Cloud con R</td>
                <td>Josefa Miranda</td>
                <td>Zoom</td>
              </tr>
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
