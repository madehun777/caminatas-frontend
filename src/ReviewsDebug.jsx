// src/ReviewsDebug.jsx
import React, { useState } from "react";

function ReviewsDebug() {
  const [caminataId, setCaminataId] = useState(1);
  const [rating, setRating] = useState(5);
  const [comentario, setComentario] = useState("");

  const handleCrearResena = async () => {
    const usuarioActual = JSON.parse(localStorage.getItem("usuarioActual") || "null");
    if (!usuarioActual) {
      alert("Debes iniciar sesión primero");
      return;
    }

    try {
      const res = await fetch("http://localhost:4000/api/resenas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usuarioId: usuarioActual.id,
          caminataId: Number(caminataId),
          rating: Number(rating),
          comentario,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert("Error: " + data.error);
        return;
      }
      alert("Reseña creada con ID " + data.id);
      setComentario("");
    } catch (e) {
      console.error(e);
      alert("Error de conexión");
    }
  };

  return (
    <section className="section">
      <h3>Debug reseñas (solo para pruebas)</h3>
      <div className="form-row">
        <label>ID caminata</label>
        <input
          type="number"
          value={caminataId}
          onChange={(e) => setCaminataId(e.target.value)}
        />
      </div>
      <div className="form-row">
        <label>Rating (1-5)</label>
        <input
          type="number"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />
      </div>
      <div className="form-row">
        <label>Comentario</label>
        <input
          type="text"
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
        />
      </div>
      <button className="btn btn-primary" onClick={handleCrearResena}>
        Crear reseña
      </button>
    </section>
  );
}

export default ReviewsDebug;
