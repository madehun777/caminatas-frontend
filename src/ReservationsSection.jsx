import React, { useEffect, useState } from "react";
import { API_BASE } from "./apiConfig";

const ReservationsSection = () => {
  const [caminatas, setCaminatas] = useState([]);
  const [seleccionada, setSeleccionada] = useState(null);
  const [seguro, setSeguro] = useState("basico");
  const [participantes, setParticipantes] = useState(1);
  const [cargando, setCargando] = useState(false);
  const [mostrandoPago, setMostrandoPago] = useState(false);

  const usuario = JSON.parse(localStorage.getItem("usuarioActual") || "null");
  const estaLogueado = !!usuario;
  const esEmpresa = usuario?.tipo === "juridica";

  useEffect(() => {
    fetch(`${API_BASE}/api/caminatas`)
      .then((r) => r.json())
      .then((data) => Array.isArray(data) && setCaminatas(data))
      .catch(console.error);
  }, []);

  const handleReservarClick = (hike) => {
    if (!estaLogueado) {
      alert("Debes iniciar sesión para hacer una reserva.");
      return;
    }
    setSeleccionada(hike);
    setSeguro("basico");
    setParticipantes(1);
    setMostrandoPago(false);
  };

  const handleEnviarReserva = async (e) => {
    e.preventDefault();
    if (!seleccionada || !usuario) return;

    setCargando(true);
    try {
      const res = await fetch(`${API_BASE}/api/inscripciones`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usuarioId: usuario.id,
          caminataId: seleccionada.id,
          seguro,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert("Error al crear la reserva: " + data.error);
        return;
      }
      setMostrandoPago(true);
    } catch (err) {
      console.error(err);
      alert("Error de conexión al crear la reserva.");
    } finally {
      setCargando(false);
    }
  };

  const precioUnitario = seleccionada?.precio || 120000;

  const recargoSeguro =
    seguro === "deportivo" ? 30000 : seguro === "empresarial" ? 50000 : 0;

  const precioBase = esEmpresa
    ? precioUnitario * participantes
    : precioUnitario;

  const total = precioBase + recargoSeguro;

  return (
    <section className="section">
      <div className="section-header">
        <h2>Reservar caminata</h2>
        <p>
          Elige una caminata y completa tu reserva. Los usuarios empresariales
          pueden registrar varios participantes.
        </p>
      </div>

      <div className="hikes-grid">
        {caminatas.map((hike) => (
          <article key={hike.id} className="hike-card">
            <div className="hike-card-image">
              {hike.imagen && <img src={hike.imagen} alt={hike.nombre} />}
            </div>
            <div className="hike-card-body">
              <h3>{hike.nombre}</h3>
              <p>{hike.descripcionCorta}</p>
              <p>
                <strong>Lugar:</strong> {hike.lugar}
              </p>
              <p>
                <strong>Fecha:</strong>{" "}
                {new Date(hike.fecha).toLocaleDateString("es-CO")}
              </p>
              <p>
                <strong>Precio:</strong>{" "}
                {hike.precio &&
                  hike.precio.toLocaleString("es-CO", {
                    style: "currency",
                    currency: "COP",
                  })}
              </p>
              <button
                className="btn btn-primary"
                onClick={() => handleReservarClick(hike)}
              >
                Reserva ya
              </button>
            </div>
          </article>
        ))}
      </div>

      {seleccionada && (
        <div
          className="section section-alt"
          style={{ marginTop: "2rem", borderTop: "1px solid #ddd" }}
        >
          <h3>Reserva para: {seleccionada.nombre}</h3>
          <p>
            <strong>Fecha:</strong>{" "}
            {new Date(seleccionada.fecha).toLocaleDateString("es-CO")}
          </p>
          <p>
            <strong>Precio por persona:</strong>{" "}
            {precioUnitario.toLocaleString("es-CO", {
              style: "currency",
              currency: "COP",
            })}
          </p>

          <form
            onSubmit={handleEnviarReserva}
            style={{ maxWidth: 500, marginTop: "1rem" }}
          >
            {esEmpresa && (
              <div className="form-row">
                <label>Número de participantes</label>
                <input
                  type="number"
                  min={1}
                  value={participantes}
                  onChange={(e) =>
                    setParticipantes(Math.max(1, Number(e.target.value) || 1))
                  }
                />
              </div>
            )}

            <div className="form-row">
              <label>Tipo de seguro</label>
              <select
                value={seguro}
                onChange={(e) => setSeguro(e.target.value)}
              >
                <option value="basico">Básico (incluido)</option>
                <option value="deportivo">Deportivo (+ $30.000)</option>
                <option value="empresarial">Empresarial (+ $50.000)</option>
              </select>
            </div>

            <div style={{ marginTop: "1rem" }}>
              <p>
                <strong>Subtotal caminata:</strong>{" "}
                {precioBase.toLocaleString("es-CO", {
                  style: "currency",
                  currency: "COP",
                })}
              </p>
              <p>
                <strong>Recargo seguro:</strong>{" "}
                {recargoSeguro.toLocaleString("es-CO", {
                  style: "currency",
                  currency: "COP",
                })}
              </p>
              <p>
                <strong>Total a pagar:</strong>{" "}
                {total.toLocaleString("es-CO", {
                  style: "currency",
                  currency: "COP",
                })}
              </p>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={cargando}
            >
              {cargando ? "Registrando reserva..." : "Confirmar reserva"}
            </button>
          </form>

          {mostrandoPago && (
            <div
              className="modal-backdrop"
              onClick={() => setMostrandoPago(false)}
            >
              <div
                className="modal modal-pago"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="modal-close"
                  type="button"
                  onClick={() => setMostrandoPago(false)}
                >
                  ✕
                </button>
                <h3>Completar pago</h3>
                <p>
                  Monto a pagar:{" "}
                  {total.toLocaleString("es-CO", {
                    style: "currency",
                    currency: "COP",
                  })}
                </p>
                <p>
                  Aquí iría el botón real de Mercado Pago (link de pago o
                  integración con su SDK).
                </p>
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={() => {
                    window.open("https://www.mercadopago.com.co", "_blank");
                    alert(
                      "Pago registrado correctamente. ¡Tu reserva ha sido confirmada!"
                    );
                    setMostrandoPago(false);
                    setSeleccionada(null);
                  }}
                >
                  Pagar con Mercado Pago
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default ReservationsSection;
