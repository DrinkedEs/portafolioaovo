import {
  sharedDatabaseSchema,
  sharedDatabaseSchemaCopy,
} from '../data/moldProject'

export function DatabaseSchemaSection() {
  return (
    <section
      id="molde-bd"
      className="section section-wide schema-section"
      aria-labelledby="schema-heading"
    >
      <h2 id="schema-heading" className="section-title">
        {sharedDatabaseSchemaCopy.title}
      </h2>
      <p className="section-lead schema-lead">{sharedDatabaseSchemaCopy.lead}</p>
      <div className="schema-grid">
        {sharedDatabaseSchema.map((img) => (
          <figure key={img.src} className="molde-figure schema-figure">
            <a
              href={img.src}
              target="_blank"
              rel="noopener noreferrer"
              className="molde-img-link"
              aria-label={`Ampliar: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="molde-img"
              />
            </a>
          </figure>
        ))}
      </div>
    </section>
  )
}
