import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const Navbar = () => {
  const navigate = useNavigate();
  const [usuarioActivo, setUsuarioActivo] = useState(() => {
    return JSON.parse(localStorage.getItem("usuarioActivo"));
  });

  useEffect(() => {
    const sincronizarUsuario = () => {
      setUsuarioActivo(JSON.parse(localStorage.getItem("usuarioActivo")));
    };

    window.addEventListener("storage", sincronizarUsuario);
    window.addEventListener("usuario-cambio", sincronizarUsuario);

    return () => {
      window.removeEventListener("storage", sincronizarUsuario);
      window.removeEventListener("usuario-cambio", sincronizarUsuario);
    };
  }, []);

  const cerrarSesion = () => {
    localStorage.removeItem("usuarioActivo");
    window.dispatchEvent(new Event("usuario-cambio"));
    navigate("/");
  };

  return (
    <nav className="navbar-principal">
      <div className="nav-wrapper">
        <Link to="/" className="brand-link">ExponT</Link>

        <div className="nav-links">
          <Link to="/" className="nav-link-top">Home</Link>
          <Link to="/registro" className="nav-link-top">Registrarse</Link>
          {!usuarioActivo && <Link to="/login" className="nav-link-top">Autenticarse</Link>}
          <Link to="/inscripcion" className="nav-link-top">Inscribirse</Link>
          {usuarioActivo && (
            <button type="button" className="nav-link-top nav-button-top" onClick={cerrarSesion}>
              Cerrar sesion
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
