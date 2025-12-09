import React, { useState } from "react";

const HikesGrid = ({ hikes }) => {
  const [selectedHike, setSelectedHike] = useState(null);

  if (!hikes || hikes.length === 0) {
    return <p className="empty-state">No se encontraron caminatas.</p>;
  }

  return (
    <>
      <div className="cards-grid">
        {hikes.map((hike) => (
          <article key={hike.id} className="card-hike">
            <div
              className="card-hike-image"
              style={{ backgroundImage: `url(${hike.imagen})` }}
            >
              <span className="chip chip-type">{hike.tipo}</span>
              <span
                className={`chip chip-diff diff-${hike.dificultad.toLowerCase()}`}
              >
                {hike.dificultad}
              </span>
            </div>
            <div className="card-hike-body">
              <h3>{hike.nombre}</h3>
              <p className="card-hike-location">{hike.lugar}</p>
              <p className="card-hike-text">{hike.descripcionCorta}</p>
              <p className="card-hike-price">
                {hike.precio &&
                  hike.precio.toLocaleString("es-CO", {
                    style: "currency",
                    currency: "COP",
                  })}
              </p>
              <div className="card-hike-meta">
                <span>
                  {new Date(hike.fecha).toLocaleDateString("es-CO")}
                </span>
                <button
                  className="btn-link"
                  type="button"
                  onClick={() => setSelectedHike(hike)}
                >
                  Ver detalles
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedHike && (
        <div className="modal-backdrop" onClick={() => setSelectedHike(null)}>
          <div
            className="modal modal-hike-detail"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              type="button"
              onClick={() => setSelectedHike(null)}
            >
              ✕
            </button>
            <div className="modal-hike-image">
              {selectedHike.imagen && (
                <img
                  src={selectedHike.imagen}
                  alt={selectedHike.nombre}
                />
              )}
            </div>
            <div className="modal-hike-content">
              <h2>{selectedHike.nombre}</h2>
              <p>
                <strong>Tipo:</strong> {selectedHike.tipo} ·{" "}
                <strong>Modalidad:</strong> {selectedHike.modalidad} ·{" "}
                <strong>Dificultad:</strong> {selectedHike.dificultad}
              </p>
              <p>
                <strong>Lugar:</strong> {selectedHike.lugar}
              </p>
              <p>
                <strong>Fecha:</strong>{" "}
                {new Date(selectedHike.fecha).toLocaleDateString("es-CO")}
              </p>
              <p>
                <strong>Precio:</strong>{" "}
                {selectedHike.precio &&
                  selectedHike.precio.toLocaleString("es-CO", {
                    style: "currency",
                    currency: "COP",
                  })}
              </p>
              <p style={{ marginTop: "0.8rem" }}>
                {selectedHike.descripcionCorta}
              </p>

              {selectedHike.nombre === "Reto Extremo: Pico del Jaguar" && (
                <div style={{ marginTop: "1rem" }}>
                  <h3>Pico del Jaguar – La Ruta de los Inquebrantables</h3>
                  <p>
                    <strong>Nivel de dificultad:</strong> Alta (solo para atletas
                    experimentados)
                  </p>
                  <p>
                    <strong>Tipo de caminata:</strong> Competencia / Montaña avanzada
                  </p>
                  <p>
                    <strong>Ubicación:</strong> Sierra Nevada de Santa Marta (ruta sur,
                    ascenso al Pico del Jaguar – ficticio)
                  </p>

                  <h4>Descripción del trayecto</h4>
                  <p>
                    Travesía extrema de 48 km con más de 3.500 m de desnivel positivo,
                    en terreno técnico de selva y alta montaña. La ruta se divide en
                    tres fases:
                  </p>
                  <ul>
                    <li>
                      <strong>Fase I – Bosque de niebla (km 0–15):</strong> bosque
                      húmedo, terreno resbaladizo y raíces. Punto clave: Cascada
                      Perdida del Jagüey (PC1), último punto de agua abundante.
                    </li>
                    <li>
                      <strong>Fase II – Transición y pared (km 16–32):</strong> ascenso
                      muy empinado, paso de selva a páramo, tramos con cuerdas fijas.
                      Punto clave: Anfiteatro de Piedra, mirador rocoso y sitio
                      ceremonial.
                    </li>
                    <li>
                      <strong>Fase III – Cima y resistencia (km 33–48):</strong> clima
                      frío, menos oxígeno y terreno rocoso con frailejones. Meta en la
                      cumbre: Laguna Sagrada de las Nubes, lago turquesa rodeado de
                      nieve.
                    </li>
                  </ul>

                  <h4>Requisitos y equipo obligatorio</h4>
                  <ul>
                    <li>
                      Ropa térmica de alta montaña y botas impermeables con soporte de
                      tobillo.
                    </li>
                    <li>
                      Kit de supervivencia: manta térmica, linterna frontal, botiquín
                      básico.
                    </li>
                    <li>Alimentos de alta densidad energética para 2 días.</li>
                    <li>
                      Hidratación a cargo del patrocinador (Gatorade Endurance) en 3
                      puntos de control; el participante debe llevar pastillas
                      potabilizadoras.
                    </li>
                    <li>
                      Competencia de 2 días con campamento obligatorio en el
                      Anfiteatro de Piedra (km 32) y descanso mínimo de 6 horas por
                      seguridad.
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HikesGrid;
