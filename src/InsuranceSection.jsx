import React from "react";

const InsuranceSection = () => (
  <section id="seguros" className="section section-alt">
    <div className="section-header">
      <h2>Seguros para tus caminatas</h2>
      <p>
        Todas las caminatas incluyen un seguro básico y puedes agregar
        coberturas adicionales según el tipo de actividad.
      </p>
    </div>
    <div className="cards-grid three">
      <article className="card-simple">
        <h3>Básico incluido</h3>
        <p>
          Cobertura general para caminatas recreativas: asistencia médica
          básica y traslado.
        </p>
        <ul>
          <li>Incluido en el costo</li>
          <li>Aplicable a caminatas recreativas</li>
          <li>Condiciones estándar</li>
        </ul>
      </article>
      <article className="card-simple">
        <h3>Accidentes deportivos</h3>
        <p>
          Diseñado para caminatas deportivas y de montaña con entrenamientos
          exigentes.
        </p>
        <ul>
          <li>Fracturas y torceduras</li>
          <li>Rescate en montaña</li>
          <li>Equipos especializados</li>
        </ul>
      </article>
      <article className="card-simple">
        <h3>Empresarial obligatorio</h3>
        <p>
          Seguro especial para caminatas contratadas por empresas con grupos
          grandes.
        </p>
        <ul>
          <li>Cobertura colectiva</li>
          <li>Responsabilidad civil</li>
          <li>Personalización por evento</li>
        </ul>
      </article>
    </div>
  </section>
);

export default InsuranceSection;
