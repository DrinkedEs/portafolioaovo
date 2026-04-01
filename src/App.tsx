import { useCallback, useState } from 'react'
import './App.css'
import { DatabaseSchemaSection } from './components/DatabaseSchemaSection'
import { MoldProjectModal } from './components/MoldProjectModal'
import { OlsPinturaModal } from './components/OlsPinturaModal'
import {
  about,
  areas,
  education,
  experience,
  featuredProject,
  hero,
  highlights,
  languages,
  migration,
  navEntries,
  olsPinturaSpotlight,
  profile,
  siteTechNote,
  socialService,
  stack,
} from './data/portfolio'

function App() {
  const [moldOpen, setMoldOpen] = useState(false)
  const [olsOpen, setOlsOpen] = useState(false)

  const openMold = useCallback(() => setMoldOpen(true), [])

  const closeMold = useCallback(() => setMoldOpen(false), [])

  const openOls = useCallback(() => setOlsOpen(true), [])

  const closeOls = useCallback(() => setOlsOpen(false), [])

  return (
    <div className="page">
      <header className="header">
        <a href="#inicio" className="logo">
          Alexis<span className="logo-accent"> Ovaldezo</span>
        </a>
        <nav className="nav" aria-label="Principal">
          {navEntries.map((entry) => {
            if (entry.kind === 'link') {
              return (
                <a key={entry.href} href={entry.href}>
                  {entry.label}
                </a>
              )
            }
            if (entry.kind === 'molde') {
              return (
                <button
                  key={entry.label}
                  type="button"
                  className="nav-molde"
                  onClick={openMold}
                >
                  {entry.label}
                </button>
              )
            }
            return (
              <button
                key={entry.label}
                type="button"
                className="nav-molde nav-ols"
                onClick={openOls}
              >
                {entry.label}
              </button>
            )
          })}
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero section">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 className="hero-title">{hero.title}</h1>
          <p className="hero-sub">{hero.subtitle}</p>
          <p className="hero-profile-line">{profile.shortTitle}</p>
          <ul className="highlights">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={openMold}
            >
              Ver caso de inyección
            </button>
            <a className="btn btn-ghost" href="#stack">
              Stack técnico
            </a>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={openOls}
            >
              Caso OLS / pintura
            </button>
            <a className="btn btn-ghost" href="#contacto">
              Contacto
            </a>
          </div>
        </section>

        <section id="sobre-mi" className="section about-section">
          <h2 className="section-title">{about.title}</h2>
          <div className="about-body">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section id="proyectos" className="section section-tight section-wide">
          <h2 className="section-title">Proyecto destacado</h2>
          <p className="section-lead">
            Cambio de molde en inyección: capturas, video de báscula, flujo e
            infra en una vista aparte. Las tablas de datos compartidas (molde +
            OLS) están siempre visibles más abajo.
          </p>

          <article className="card card-featured">
            <div className="card-featured-inner">
              <div className="card-featured-copy">
                <span className="badge">Inyección · Planta</span>
                <h3 className="card-title">{featuredProject.title}</h3>
                <p className="card-body">{featuredProject.short}</p>
                <ul className="tag-list">
                  {featuredProject.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="card-featured-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={openMold}
                  >
                    Ver caso de inyección
                  </button>
                  <a
                    className="btn btn-ghost"
                    href={featuredProject.galleryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Cloudinary ↗
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="card-featured-visual card-featured-visual--btn"
                onClick={openMold}
                aria-label="Abrir galería del caso de inyección"
              >
                <div className="visual-frame">
                  <div className="visual-grid" />
                  <div className="visual-label">
                    <span>Toca para abrir</span>
                    <strong>Caso inyección</strong>
                  </div>
                </div>
              </button>
            </div>
          </article>

          <aside className="callout">
            <h3 className="callout-title">{migration.title}</h3>
            <p>{migration.text}</p>
          </aside>
        </section>

        <DatabaseSchemaSection />

        <section id="areas" className="section">
          <h2 className="section-title">Áreas de impacto</h2>
          <p className="section-lead">
            Monitoreo y trazabilidad en tiempo real en Pintura, Ensamble e
            Inyección — siempre con foco en producción y cumplimiento
            automotriz.
          </p>
          <div className="area-grid">
            {areas.map((area) => (
              <article key={area.id} className="card card-area">
                <h3 className="card-title">{area.title}</h3>
                <p className="area-summary">{area.summary}</p>
                <ul className="area-bullets">
                  {area.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="ols-pintura" className="section section-wide ols-spotlight-section">
          <h2 className="section-title">{olsPinturaSpotlight.title}</h2>
          <p className="section-lead">{olsPinturaSpotlight.lead}</p>
          <article className="card ols-spotlight-card">
            <div className="ols-spotlight-inner">
              <div>
                <span className="badge">Pintura · GP12 · Ensamble</span>
                <h3 className="card-title">Galería técnica completa</h3>
                <p className="card-body">
                  Dashboards, correos de turno, OLS en estación, PLC, SAP,
                  MySQL, visión + IA, Tesla / Nissan y despliegue Linux — en un
                  solo recorrido con todas las capturas y videos.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-primary ols-spotlight-btn"
                onClick={openOls}
              >
                Abrir caso OLS / pintura
              </button>
            </div>
          </article>
        </section>

        <section id="experiencia" className="section section-wide experience-section">
          <h2 className="section-title">Experiencia</h2>
          <p className="section-lead">
            Trayectoria técnica en industria y experiencia complementaria en
            operación al cliente.
          </p>
          <div className="experience-grid">
            {experience.map((job) => (
              <article key={job.id} className="card exp-card">
                <p className="exp-period">{job.period}</p>
                <h3 className="exp-role">{job.role}</h3>
                <p className="exp-org">{job.org}</p>
                <ul className="exp-bullets">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="formacion" className="section formation-section">
          <h2 className="section-title">Formación y servicio social</h2>
          <div className="formation-grid">
            <div className="formation-edu">
              {education.map((ed) => (
                <article key={ed.id} className="card edu-card">
                  <h3 className="edu-title">{ed.title}</h3>
                  <p className="edu-school">{ed.school}</p>
                  <p className="edu-period">{ed.period}</p>
                  {'detail' in ed && ed.detail ? (
                    <p className="edu-detail">{ed.detail}</p>
                  ) : null}
                </article>
              ))}
              <div className="card edu-card languages-card">
                <h3 className="edu-title">Idiomas</h3>
                <ul className="lang-list">
                  {languages.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>
            <article className="card social-card">
              <h3 className="edu-title">{socialService.title}</h3>
              <ul className="social-periods">
                {socialService.periods.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <ul className="exp-bullets">
                {socialService.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section id="stack" className="section section-stack">
          <h2 className="section-title">Stack y competencias</h2>
          <p className="section-lead">
            Herramientas y líneas técnicas que aplico en desarrollo e industria.
          </p>
          <ul className="stack-list">
            {stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </section>

        <section id="contacto" className="section contact-section">
          <h2 className="section-title">Contacto</h2>
          <p className="section-lead">
            ¿Colaboramos en un proyecto industrial o de software? Escríbeme o
            márcame.
          </p>
          <div className="contact-links">
            <a className="contact-pill" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="contact-pill" href={`tel:${profile.phoneTel}`}>
              {profile.phoneDisplay} · México (+52)
            </a>
            <a
              className="contact-pill contact-pill--whatsapp"
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp · mismo número
            </a>
          </div>
          <p className="contact-phone-note">
            Número: <strong>{profile.phoneDisplay}</strong> — puedes llamar,
            escribir por WhatsApp o usar el botón flotante.
          </p>
        </section>
      </main>

      <footer className="footer">
        <p className="footer-note">
          Sistemas auditados y aprobados bajo estándares automotrices ·
          referencias: Tesla, Nissan
        </p>
        <p className="footer-tech">{siteTechNote}</p>
        <p className="footer-copy">
          © {new Date().getFullYear()} {profile.name}. Portafolio profesional.
        </p>
      </footer>

      <MoldProjectModal open={moldOpen} onClose={closeMold} />
      <OlsPinturaModal open={olsOpen} onClose={closeOls} />

      <a
        href={profile.whatsappUrl}
        className="wa-fab"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp con Alexis Ovaldezo"
      >
        <span className="wa-fab-icon" aria-hidden>
          <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </span>
        <span className="wa-fab-text">WhatsApp</span>
      </a>
    </div>
  )
}

export default App
