import React, { useEffect, useState } from "react";
import { API_BASE } from "./apiConfig";

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("es-CO");
}

function TestimonialsSection() {
  const [resenas, setResenas] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [respuesta, setRespuesta] = useState("");

  const usuario = JSON.parse(localStorage.getItem("usuarioActual") || "null");
  const esAdmin = usuario && usuario.email === "admin@demo.com";

  useEffect(() => {
    fetch(`${API_BASE}/api/caminatas/2/resenas`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setResenas(data);
      })
      .catch(console.error);
  }, []);

  const handleResponder = async () => {
    if (!selectedId || !respuesta.trim()) return;
    try {
      const res = await fetch(
        `${API_BASE}/api/resenas/${selectedId}/responder`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            adminId: usuario.id,
            respuesta,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        alert("Error al guardar la respuesta: " + data.error);
        return;
      }
      setResenas((prev) =>
        prev.map((r) =>
          r.id === selectedId ? { ...r, respuestaAdmin: respuesta } : r
        )
      );
      setRespuesta("");
      setSelectedId(null);
    } catch (e) {
      console.error(e);
      alert("Error de conexión al responder la reseña.");
    }
  };

  return (
    <section className="section section-alt">
      <div className="section-header">
        <h2>Opiniones de participantes</h2>
        <p>
          Comentarios reales de personas que ya participaron en nuestras
          caminatas.
        </p>
      </div>

      <div className="testimonials-grid">
        {resenas.length === 0 && (
          <p>Aún no hay reseñas registradas para esta caminata.</p>
        )}

        {resenas.map((r) => (
          <article key={r.id} className="testimonial-card">
            <header className="testimonial-header">
              <h3>{r.caminataNombre}</h3>
              <span className="testimonial-rating">{r.rating}/5 ⭐</span>
            </header>

            <p className="testimonial-text">“{r.comentario}”</p>

            <footer className="testimonial-footer">
              <span className="testimonial-author">{r.autorNombre}</span>
              <span className="testimonial-date">
                {formatDate(r.fecha)}
              </span>
            </footer>

            {r.respuestaAdmin && (
              <div className="testimonial-admin">
                <strong>Respuesta del administrador:</strong>
                <p>{r.respuestaAdmin}</p>
              </div>
            )}

            {esAdmin && (
              <div style={{ marginTop: "0.6rem" }}>
                <label>
                  <input
                    type="radio"
                    name="resenaSeleccionada"
                    value={r.id}
                    checked={selectedId === r.id}
                    onChange={() => setSelectedId(r.id)}
                  />{" "}
                  Seleccionar esta reseña para responder
                </label>
              </div>
            )}
          </article>
        ))}
      </div>

      {esAdmin && (
        <div
          className="section"
          style={{
            marginTop: "1.5rem",
            borderTop: "1px solid #ddd",
            paddingTop: "1rem",
          }}
        >
          <h3>Responder reseñas (solo administrador)</h3>
          <p>
            Selecciona una reseña arriba y escribe tu respuesta para que quede
            visible al público.
          </p>
          <textarea
            rows={3}
            style={{ width: "100%", maxWidth: "600px" }}
            value={respuesta}
            onChange={(e) => setRespuesta(e.target.value)}
            placeholder="Escribe aquí la respuesta del administrador..."
          />
          <br />
          <button
            className="btn btn-primary"
            onClick={handleResponder}
            disabled={!selectedId || !respuesta.trim()}
            style={{ marginTop: "0.5rem" }}
          >
            Enviar respuesta
          </button>
        </div>
      )}
    </section>
  );
}

export default TestimonialsSection;
