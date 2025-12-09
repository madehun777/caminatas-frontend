import React, { useState } from "react";
import { API_BASE } from "./apiConfig";


function AuthSection({ onLoginSuccess }) {
  const [modo, setModo] = useState("login"); // "login" | "registro"
  const [tipoUsuario, setTipoUsuario] = useState("natural"); // "natural" | "juridica"

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    password: "",
    documento: "",
    fechaNacimiento: "",
    nit: "",
    representante: "",
    numeroParticipantes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // LOGIN
    if (modo === "login") {
      try {
      const res = await fetch(`${API_BASE}/api/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: form.email,
            password: form.password,
          }),
        });

        if (!res.ok) {
          const err = await res.json();
          alert("Error al iniciar sesión: " + err.error);
          return;
        }

        const data = await res.json();
        localStorage.setItem("usuarioActual", JSON.stringify(data));
        alert(
          `Sesión iniciada como ${data.nombre} (${
            data.rol === "admin" ? "Admin" : "Usuario"
          })`
        );

        if (onLoginSuccess) onLoginSuccess();
      } catch (error) {
        console.error(error);
        alert("Error de conexión con el servidor");
      }
      return;
    }

    // REGISTRO
    const payload =
      tipoUsuario === "natural"
        ? {
            tipo: "natural",
            nombre: form.nombre,
            email: form.email,
            telefono: form.telefono,
            password: form.password,
            documento: form.documento,
            fechaNacimiento: form.fechaNacimiento,
          }
        : {
            tipo: "juridica",
            nombre: form.nombre,
            email: form.email,
            telefono: form.telefono,
            password: form.password,
            nit: form.nit,
            representante: form.representante,
            numeroParticipantes: Number(form.numeroParticipantes || 0),
          };

    try {
      const res = await fetch(`${API_BASE}/api/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json();
        alert("Error al registrar: " + err.error);
        return;
      }

      const data = await res.json();
      alert("Registro exitoso. ID: " + data.id);

      setForm({
        nombre: "",
        email: "",
        telefono: "",
        password: "",
        documento: "",
        fechaNacimiento: "",
        nit: "",
        representante: "",
        numeroParticipantes: "",
      });
    } catch (error) {
      console.error(error);
      alert("Error de conexión con el servidor");
    }
  };

  return (
    <section className="section section-alt">
      <div className="section-header">
        <h2>{modo === "login" ? "Iniciar sesión" : "Crear cuenta"}</h2>
        <p>
          Regístrate como persona natural o jurídica para inscribirte en
          caminatas y gestionar tus actividades.
        </p>
      </div>

      <div className="auth-toggle">
        <button
          className={modo === "login" ? "auth-tab active" : "auth-tab"}
          onClick={() => setModo("login")}
        >
          Iniciar sesión
        </button>
        <button
          className={modo === "registro" ? "auth-tab active" : "auth-tab"}
          onClick={() => setModo("registro")}
        >
          Registrarse
        </button>
      </div>

      {modo === "registro" && (
        <div className="auth-toggle tipo">
          <button
            className={
              tipoUsuario === "natural" ? "auth-pill active" : "auth-pill"
            }
            onClick={() => setTipoUsuario("natural")}
          >
            Persona natural
          </button>
          <button
            className={
              tipoUsuario === "juridica" ? "auth-pill active" : "auth-pill"
            }
            onClick={() => setTipoUsuario("juridica")}
          >
            Persona jurídica
          </button>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        {modo === "registro" && (
          <>
            <div className="form-row">
              <label>Nombre</label>
              <input
                name="nombre"
                type="text"
                value={form.nombre}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <label>Teléfono</label>
              <input
                name="telefono"
                type="tel"
                value={form.telefono}
                onChange={handleChange}
                required
              />
            </div>
          </>
        )}

        <div className="form-row">
          <label>Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <label>Contraseña</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        {modo === "registro" && tipoUsuario === "natural" && (
          <>
            <div className="form-row">
              <label>Documento</label>
              <input
                name="documento"
                type="text"
                value={form.documento}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <label>Fecha de nacimiento</label>
              <input
                name="fechaNacimiento"
                type="date"
                value={form.fechaNacimiento}
                onChange={handleChange}
                required
              />
            </div>
          </>
        )}

        {modo === "registro" && tipoUsuario === "juridica" && (
          <>
            <div className="form-row">
              <label>NIT</label>
              <input
                name="nit"
                type="text"
                value={form.nit}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <label>Representante</label>
              <input
                name="representante"
                type="text"
                value={form.representante}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <label>Número de participantes</label>
              <input
                name="numeroParticipantes"
                type="number"
                min="1"
                value={form.numeroParticipantes}
                onChange={handleChange}
                required
              />
            </div>
          </>
        )}

        <button type="submit" className="btn btn-primary auth-submit">
          {modo === "login" ? "Entrar" : "Registrarme"}
        </button>
      </form>
    </section>
  );
}

export default AuthSection;
