// src/Navbar.jsx
import React from "react";
import logo from "./assets/logo.jpg";

function Navbar({ onChangeSection }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="Logo CaminatasColombia" className="navbar-logo-img" />
        <div className="navbar-logo-text">CaminatasColombia</div>
      </div>

      <nav className="navbar-links">
        <button onClick={() => onChangeSection("inicio")}>Inicio</button>
        <button onClick={() => onChangeSection("caminatas")}>Caminatas</button>
        <button onClick={() => onChangeSection("seguros")}>Seguros</button>
        <button onClick={() => onChangeSection("blog")}>Blog</button>
        <button onClick={() => onChangeSection("opiniones")}>Opiniones</button>
        <button onClick={() => onChangeSection("reservas")}>Reservar</button>
        <button onClick={() => onChangeSection("auth")}>Iniciar sesión</button>
      </nav>
    </header>
  );
}

export default Navbar;
