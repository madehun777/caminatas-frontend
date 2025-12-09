import React, { useEffect, useState } from "react";
import imgCaminatas from "./assets/carrusel-1.jpg";
import imgBlog from "./assets/carrusel-2.jpeg";
import imgOpiniones from "./assets/carrusel-3.jpeg";
import imgAuth from "./assets/carrusel-4.jpg";

const slides = [
  {
    id: 1,
    section: "caminatas",
    title: "Explora caminatas",
    text: "Rutas recreativas, deportivas y de competencia por toda Colombia.",
    image: imgCaminatas,
  },
  {
    id: 2,
    section: "blog",
    title: "Blog y comunidad",
    text: "Historias, consejos, fotos y videos de la comunidad senderista.",
    image: imgBlog,
  },
  {
    id: 3,
    section: "opiniones",
    title: "Opiniones reales",
    text: "Lee calificaciones y comentarios de quienes ya hicieron las rutas.",
    image: imgOpiniones,
  },
  {
    id: 4,
    section: "auth",
    title: "Regístrate o inicia sesión",
    text: "Crea tu cuenta y gestiona tus caminatas y reservas.",
    image: imgAuth,
  },
];

function HeroCarousel({ onSelectSection }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((prev) => (prev + 1) % slides.length),
      6000
    );
    return () => clearInterval(id);
  }, []);

  const current = slides[index];

  return (
    <div className="hero-carousel-full">
      <div
        className="hero-slide-full"
        style={{ backgroundImage: `url(${current.image})` }}
      >
        <div className="hero-slide-full-overlay" />
        <div className="hero-slide-full-content">
          <h1>{current.title}</h1>
          <p>{current.text}</p>
          <button
            className="btn btn-primary"
            onClick={() => onSelectSection(current.section)}
          >
            Ir a{" "}
            {current.section === "auth" ? "iniciar sesión" : current.section}
          </button>
        </div>
      </div>

      <div className="hero-dots hero-dots-full">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
            aria-label={slide.title}
          />
        ))}
      </div>
    </div>
  );
}

export default HeroCarousel;