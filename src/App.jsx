import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Filters from "./Filters";
import HikesGrid from "./HikesGrid";
import InsuranceSection from "./InsuranceSection";
import BlogSection from "./BlogSection";
import TestimonialsSection from "./TestimonialsSection";
import AuthSection from "./AuthSection";
import Footer from "./Footer";
import CalendarSection from "./CalendarSection";
import ReservationsSection from "./ReservationsSection";
import { API_BASE } from "./apiConfig";

function App() {
  // inicio | caminatas | seguros | blog | opiniones | auth | reservas
  const [section, setSection] = useState("inicio");

  const [hikes, setHikes] = useState([]);

  const [filters, setFilters] = useState({
    texto: "",
    dificultad: "Todas",
    tipo: "Todos",
  });

useEffect(() => {
  fetch(`${API_BASE}/api/caminatas`)
    .then((res) => res.json())
    .then((data) => setHikes(Array.isArray(data) ? data : []))
    .catch((err) => console.error("Error cargando caminatas:", err));
}, []);

  const filteredHikes = hikes.filter((hike) => {
    const matchesText =
      hike.nombre.toLowerCase().includes(filters.texto.toLowerCase()) ||
      hike.lugar.toLowerCase().includes(filters.texto.toLowerCase());
    const matchesDif =
      filters.dificultad === "Todas" || hike.dificultad === filters.dificultad;
    const matchesTipo =
      filters.tipo === "Todos" || hike.tipo === filters.tipo;
    return matchesText && matchesDif && matchesTipo;
  });

  return (
    <>
      <Navbar onChangeSection={setSection} />

      <main className="single-section-main">
        {section === "inicio" && <Hero onSelectSection={setSection} />}

        {section === "caminatas" && (
          <section id="caminatas" className="section">
            <div className="section-header">
              <h2>Próximas caminatas</h2>
              <p>
                Explora nuestras caminatas recreativas, deportivas y de
                competencia en todo el país.
              </p>
            </div>
            <Filters filters={filters} setFilters={setFilters} />
            <HikesGrid hikes={filteredHikes} />
          </section>
        )}

        {section === "seguros" && <InsuranceSection />}

        {section === "blog" && <BlogSection />}

        {section === "opiniones" && (
          <>
            <TestimonialsSection />
            <CalendarSection />
          </>
        )}

        {section === "reservas" && <ReservationsSection />}

        {section === "auth" && (
          <AuthSection onLoginSuccess={() => setSection("opiniones")} />
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;
