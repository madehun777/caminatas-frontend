import React from "react";

const Footer = () => (
  <footer id="contacto" className="footer">
    <div className="footer-main">
      <div>
        <h3>CaminatasColombia</h3>
        <p>
          Organizamos caminatas recreativas, deportivas y empresariales en los
          principales destinos naturales de Colombia.
        </p>
      </div>
      <div>
        <h4>Contacto</h4>
        <p>WhatsApp: +57 300 000 0000</p>
        <p>Correo: info@caminatascolombia.com</p>
      </div>
      <div>
        <h4>Síguenos</h4>
        <div className="footer-social">
          <a href="#">Fb</a>
          <a href="#">Tw</a>
          <a href="#">Ig</a>
          <a href="#">In</a>
        </div>
      </div>
    </div>
    <p className="footer-copy">
      © {new Date().getFullYear()} CaminatasColombia. Todos los derechos
      reservados.
    </p>
  </footer>
);

export default Footer;
