import React from "react";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div>
          <p className="hero-tag">Licenciada en Informática · Analista Funcional</p>
          <h1>
            Transformo ideas en
            <br />
            proyectos digitales claros y reales.
          </h1>
          <p className="hero-text">
            Ayudo a empresas, equipos y emprendedores a organizar sus proyectos,
            definir requerimientos, crear documentación y llevar sus procesos a lo digital,
            combinando análisis de negocio, metodologías ágiles y desarrollo web.
          </p>
          <div className="hero-buttons">
            <a href="#servicios" className="btn-primary">
              Ver servicios
            </a>
            <a href="#contacto" className="btn-secondary">
              Hablemos de tu proyecto
            </a>
          </div>
        </div>
        <div className="hero-card">
          <h3>¿En qué puedo ayudarte?</h3>
          <ul>
            <li>Definir y ordenar un proyecto desde cero.</li>
            <li>Mejorar un sistema o proceso que ya existe.</li>
            <li>Crear documentación clara para tu equipo.</li>
            <li>Coordinar trabajo entre negocio y desarrollo.</li>
          </ul>
        </div>
      </div>

<section class="experiencia" id="proyectos">
  <div class="experiencia-container">

    <span class="section-label">ÁREAS DE DESARROLLO</span>

    <h2></h2>

    <p class="contratacion-intro">
     Conocimientos, habilidades y áreas de interés aplicadas al desarrollo de soluciones tecnológicas y digitales.
    </p>

    <div class="proyectos-grid">

      <article class="proyecto-card">
        <span class="proyecto-numero">01</span>
        <h3>Desarrollo web</h3>
        <p>
          Diseño y desarrollo de sitios web.
        </p>
      </article>

      <article class="proyecto-card">
        <span class="proyecto-numero">02</span>
        <h3>Bases de datos</h3>
        <p>
          Gestión y organización de información.
        </p>
      </article>

      <article class="proyecto-card">
        <span class="proyecto-numero">03</span>
        <h3>Inteligencia artificial y redes neuronales</h3>
        <p>
          Exploración, entrenamiento y experimentación con modelos de inteligencia artificial y redes neuronales
        </p>
      </article>

      <article class="proyecto-card">
        <span class="proyecto-numero">04</span>
        <h3>Desarrollo de sistemas inteligentes</h3>
        <p>
         Integración de algoritmos y modelos inteligentes para desarrollar soluciones adaptativas y eficientes
        </p>
      </article>

      <article class="proyecto-card">
        <span class="proyecto-numero">05</span>
        <h3>Automatización y soluciones inteligentes</h3>
        <p>
         Desarrollo de procesos automatizados e integración de herramientas tecnológicas.
        </p>
      </article>

    </div>

    <div class="experiencia-cierre">
      <p>
        Cada proyecto representa una oportunidad para analizar
        necesidades, organizar ideas y desarrollar soluciones
        tecnológicas que aporten valor.
      </p>
    </div>

  </div>
</section>

<section class="contratacion" id="contratacion">
  <div class="contratacion-container">

    <span class="section-label">
      MODALIDAD DE CONTRATACIÓN
    </span>

    <h2>Soluciones adaptadas a cada necesidad</h2>

    <p class="contratacion-intro">
      Trabajo de manera independiente, ofreciendo distintas
      modalidades de colaboración según los objetivos y
      requerimientos de cada proyecto.
    </p>

    
<div class="contratacion-grid">

   {/* PROYECTOS PUNTUALES */}
  <article class="contratacion-card">
    <div class="contratacion-icon">
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2"/>
        <path d="M9 4v4h6V4"/>
        <path d="M8 13h8M8 16h5"/>
      </svg>
    </div>
    <h3>Proyectos puntuales</h3>
    <p>
      Desarrollo e implementación de soluciones con
      objetivos y entregables definidos.
    </p>
  </article>

  {/* PROYECTOS ESPECIFICOS */}
  <article class="contratacion-card">
    <div class="contratacion-icon">
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="4" width="18" height="13" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
        <path d="M8 9h8M8 12h5"/>
      </svg>
    </div>
    <h3>Servicios freelance</h3>
    <p>
     Colaboraciones y desarrollos tecnológicos para empresas,
      emprendimientos y particulares, adaptados a las necesidades de cada proyecto.
    </p>
  </article>

  {/* COLABORACIONES */}
  <article class="contratacion-card">
    <div class="contratacion-icon">
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <path d="M16 11l2 2 4-4"/>
        <path d="M2 12l5-5 4 1 3-1 5 5-6 6-4-4"/>
        <path d="M7 7l-3 3 5 5"/>
        <path d="M11 8l3 3"/>
      </svg>
    </div>
    <h3>Colaboraciones profesionales</h3>
    <p>
      Trabajo conjunto con empresas, profesionales
      y equipos de desarrollo.
    </p>
  </article>

  {/* ACOMPAÑAMIENTO */}
  <article class="contratacion-card">
    <div class="contratacion-icon">
      <svg viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="1.8"
           stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 7v5l3 2"/>
        <path d="M8 2v2M16 2v2"/>
      </svg>
    </div>
    <h3>Acompañamiento continuo</h3>
    <p>
      Asesoramiento y soporte tecnológico mediante
      acuerdos de trabajo recurrentes.
    </p>
  </article>

</div>


    <div class="contratacion-cta">
      <h3>¿Tenés un proyecto en mente?</h3>
      <p>
        Conversemos sobre tus necesidades y encontremos
        la mejor manera de trabajar juntos.
      </p>
      <a href="#contacto" class="contratacion-btn">
        Hablemos de tu proyecto →
      </a>
    </div>

  </div>
</section>


    </section>
  );
}

export default Hero;