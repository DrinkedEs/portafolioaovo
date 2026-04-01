import { moldProjectIntro, moldProjectSections } from '../data/moldProject'

type Props = {
  variant?: 'page' | 'modal'
}

export function MoldProjectStory({ variant = 'page' }: Props) {
  const rootClass =
    variant === 'modal' ? 'molde-story molde-story--modal' : 'molde-story'

  return (
    <div id="molde-story" className={rootClass}>
      <div className="molde-story-head">
        <h3 className="molde-story-title">{moldProjectIntro.title}</h3>
        <p className="molde-story-lead">{moldProjectIntro.lead}</p>
        <ul className="molde-stack">
          {moldProjectIntro.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <a
          className="btn btn-ghost molde-collection-link"
          href={moldProjectIntro.collectionUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Colección completa en Cloudinary ↗
        </a>
      </div>

      <ol className="molde-toc" aria-label="Secciones del caso">
        {moldProjectSections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>
              {i + 1}. {s.title}
            </a>
          </li>
        ))}
      </ol>

      {moldProjectSections.map((section) => (
        <section key={section.id} id={section.id} className="molde-block">
          <h4 className="molde-block-title">{section.title}</h4>
          {section.body ? <p className="molde-block-body">{section.body}</p> : null}
          {section.video ? (
            <div className="molde-video-wrap">
              <video
                className="molde-video"
                controls
                playsInline
                preload="metadata"
                aria-label={section.title}
              >
                <source src={section.video.src} type="video/mp4" />
              </video>
              {section.video.caption ? (
                <p className="molde-video-caption">{section.video.caption}</p>
              ) : null}
            </div>
          ) : null}
          {section.images.length > 0 ? (
            <div
              className={
                section.images.length > 1 ? 'molde-grid' : 'molde-single'
              }
            >
              {section.images.map((img) => (
                <figure key={img.src} className="molde-figure">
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
                  {img.caption ? (
                    <figcaption className="molde-caption">{img.caption}</figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          ) : null}
        </section>
      ))}
    </div>
  )
}
