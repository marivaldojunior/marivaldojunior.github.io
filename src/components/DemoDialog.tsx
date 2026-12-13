import { useEffect, useRef } from 'react'
import { CloseIcon, ExternalIcon } from './Icons'

type Props = {
  demo: { title: string; url: string } | null
  onClose: () => void
}

/**
 * Abre a demo (por exemplo, um build Flutter Web) num iframe.
 * O iframe só existe com o diálogo aberto: a página principal não baixa
 * os megabytes do Flutter Web até o visitante pedir.
 */
export function DemoDialog({ demo, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (demo && !dialog.open) dialog.showModal()
    if (!demo && dialog.open) dialog.close()
  }, [demo])

  return (
    <dialog
      ref={ref}
      className="demo-dialog"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      aria-label={demo ? `Demo: ${demo.title}` : 'Demo'}
    >
      {demo && (
        <div className="demo-dialog__box">
          <div className="demo-dialog__bar">
            <span className="demo-dialog__title">{demo.title}</span>
            <div className="demo-dialog__actions">
              <a className="btn btn--sm" href={demo.url} target="_blank" rel="noreferrer">
                <ExternalIcon /> Nova aba
              </a>
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar demo">
                <CloseIcon />
              </button>
            </div>
          </div>
          <div className="demo-dialog__stage">
            {/* Fica atrás do iframe transparente até o Flutter Web desenhar a primeira tela. */}
            <div className="demo-dialog__loading" aria-hidden="true">
              <span className="spinner" />
              Carregando a demo em Flutter Web…
            </div>
            <iframe src={demo.url} title={`Demo de ${demo.title}`} className="demo-dialog__frame" />
          </div>
        </div>
      )}
    </dialog>
  )
}
