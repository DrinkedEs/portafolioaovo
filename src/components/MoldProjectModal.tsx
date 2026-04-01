import { useEffect, useId } from 'react'
import { MoldProjectStory } from './MoldProjectStory'

type Props = {
  open: boolean
  onClose: () => void
}

export function MoldProjectModal({ open, onClose }: Props) {
  const titleId = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    const t = window.setTimeout(() => {
      document.getElementById('molde-story')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 100)
    return () => window.clearTimeout(t)
  }, [open])

  if (!open) return null

  return (
    <div className="mold-modal-root">
      <button
        type="button"
        className="mold-modal-backdrop"
        aria-label="Cerrar galería"
        onClick={onClose}
      />
      <div
        className="mold-modal-shell"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <header className="mold-modal-chrome">
          <div className="mold-modal-chrome-text">
            <p className="mold-modal-kicker">Inyección · caso en producción</p>
            <h2 id={titleId} className="mold-modal-heading">
              Cambio de molde
            </h2>
            <p className="mold-modal-sub">
              Galería y recorrido técnico. Las tablas de BD compartidas están en
              la página principal.
            </p>
          </div>
          <button
            type="button"
            className="mold-modal-close"
            onClick={onClose}
          >
            Cerrar
          </button>
        </header>
        <div className="mold-modal-scroll">
          <MoldProjectStory variant="modal" />
        </div>
      </div>
    </div>
  )
}
