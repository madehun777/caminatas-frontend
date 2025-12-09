import React, { useEffect, useState } from "react";
import { API_BASE } from "./apiConfig";

function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function CalendarSection() {
  const [current] = useState({ year: 2025, month: 11 }); // diciembre 2025
  const [events, setEvents] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);
  const [rating, setRating] = useState(5);
  const [comentario, setComentario] = useState("");

  const user = JSON.parse(localStorage.getItem("usuarioActual") || "null");
  if (!user) {
    return (
      <section className="section section-alt">
        <h2>Mi calendario de caminatas</h2>
        <p>Debes iniciar sesión para ver tu calendario personal.</p>
      </section>
    );
  }

  useEffect(() => {
    fetch(`${API_BASE}/api/usuarios/${user.id}/caminatas`)
      .then((r) => r.json())
      .then((data) => setEvents(Array.isArray(data) ? data : []))
      .catch(console.error);
  }, [user.id]);

  const days = Array.from(
    { length: daysInMonth(current.year, current.month) },
    (_, i) => i + 1
  );

  const safeEvents = Array.isArray(events) ? events : [];
  const eventsByDay = safeEvents.reduce((acc, ev) => {
    const d = new Date(ev.fecha).getDate();
    acc[d] = acc[d] || [];
    acc[d].push(ev);
    return acc;
  }, {});

  const handleCreateReview = async () => {
    if (!selectedDay) return;
    const ev = eventsByDay[selectedDay][0];

    const res = await fetch(`${API_BASE}/api/resenas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        usuarioId: user.id,
        caminataId: ev.caminataId,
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
  };

  return (
    <section className="section section-alt">
      <h2>Mi calendario de caminatas</h2>
      <div className="calendar">
        <div className="calendar-grid">
          {days.map((d) => {
            const dayEvents = eventsByDay[d];
            const hasEvent = !!dayEvents;
            const isSelected = selectedDay === d;

            let stateClass = "";
            if (hasEvent) {
              const hasInscrito = dayEvents.some(
                (e) => e.estado === "inscrito"
              );
              const hasCompletado = dayEvents.some(
                (e) => e.estado === "completado"
              );
              if (hasCompletado) stateClass = " completed";
              if (hasInscrito) stateClass = " reserved";
            }

            return (
              <button
                key={d}
                className={
                  "calendar-day" +
                  (hasEvent ? " has-event" : "") +
                  stateClass +
                  (isSelected ? " selected" : "")
                }
                onClick={() => hasEvent && setSelectedDay(d)}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>

      {selectedDay && eventsByDay[selectedDay] && (
        <div className="calendar-detail">
          <h3>Caminatas del día {selectedDay}</h3>
          <ul>
            {eventsByDay[selectedDay].map((ev) => (
              <li key={ev.inscripcionId}>
                {ev.nombre} ({ev.fecha}) · {ev.estado}
              </li>
            ))}
          </ul>

          <h4>Crear reseña</h4>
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
          <button className="btn btn-primary" onClick={handleCreateReview}>
            Guardar reseña
          </button>
        </div>
      )}
    </section>
  );
}

export default CalendarSection;
