import {
  olsPinturaIntro,
  olsPinturaSections,
  type OlsMediaItem,
} from '../data/olsPinturaProject'

type Props = {
  variant?: 'page' | 'modal'
}

function MediaItemView({ item }: { item: OlsMediaItem }) {
  if (item.kind === 'video') {
    return (
      <div className="molde-video-wrap">
        <video
          className="molde-video"
          controls
          playsInline
          preload="metadata"
          aria-label={item.alt}
        >
          <source src={item.src} type="video/mp4" />
        </video>
      </div>
    )
  }
  return (
    <figure className="molde-figure">
      <a
        href={item.src}
        target="_blank"
        rel="noopener noreferrer"
        className="molde-img-link"
        aria-label={`Ampliar: ${item.alt}`}
      >
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          className="molde-img"
        />
      </a>
    </figure>
  )
}

export function OlsPinturaStory({ variant = 'page' }: Props) {
  const rootClass =
    variant === 'modal' ? 'molde-story molde-story--modal ols-story' : 'molde-story ols-story'

  return (
    <div id="ols-story" className={rootClass}>
      <div className="molde-story-head">
        <h3 className="molde-story-title">{olsPinturaIntro.title}</h3>
        <p className="molde-story-lead">{olsPinturaIntro.lead}</p>
        <ul className="molde-stack">
          {olsPinturaIntro.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <ol className="molde-toc" aria-label="Secciones OLS y pintura">
        {olsPinturaSections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`}>
              {i + 1}. {s.title}
            </a>
          </li>
        ))}
      </ol>

      {olsPinturaSections.map((section) => (
        <section key={section.id} id={section.id} className="molde-block">
          <h4 className="molde-block-title">{section.title}</h4>
          {section.body ? <p className="molde-block-body">{section.body}</p> : null}
          {section.media.length > 0 ? (
            <div
              className={
                section.media.length === 1
                  ? 'molde-single'
                  : section.media.some((m) => m.kind === 'video')
                    ? 'ols-media-mixed'
                    : 'molde-grid'
              }
            >
              {section.media.map((m) => (
                <MediaItemView key={m.src} item={m} />
              ))}
            </div>
          ) : null}
        </section>
      ))}

      <p className="ols-closing-note">{olsPinturaIntro.closingNote}</p>
    </div>
  )
}
