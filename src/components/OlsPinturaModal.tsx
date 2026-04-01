import { useEffect, useId } from 'react'
import { OlsPinturaStory } from './OlsPinturaStory'

type Props = {
  open: boolean
  onClose: () => void
}

export function OlsPinturaModal({ open, onClose }: Props) {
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
      document.getElementById('ols-story')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 100)
    return () => window.clearTimeout(t)
  }, [open])

  if (!open) return null

  return (
    <div className="mold-modal-root ols-modal-root">
      <button
        type="button"
        className="mold-modal-backdrop"
        aria-label="Cerrar galería OLS"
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
            <p className="mold-modal-kicker">Pintura · GP12 · OLS</p>
            <h2 id={titleId} className="mold-modal-heading">
              Caso completo
            </h2>
            <p className="mold-modal-sub">
              Dashboards, reportes, PLC, SAP HANA, MySQL y visión con IA.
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
          <OlsPinturaStory variant="modal" />
        </div>
      </div>
    </div>
  )
}
