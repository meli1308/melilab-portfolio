import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <p>© Todos los derechos reservados {new Date().getFullYear()} · Melina Benítez · Proyectos digitales y análisis funcional</p>
        <div className="footer-links">
          {/* Acá después podés poner tu LinkedIn real */}
          <a href="www.linkedin.com/in/melina-estefanía-benitez" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
         
        </div>
      </div>
    </footer>
  );
}

export default Footer;
