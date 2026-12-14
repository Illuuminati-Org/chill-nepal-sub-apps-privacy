import { useEffect, useId, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Check, Copy, ExternalLink, X } from 'lucide-react'
import { getLogoPath, getPrivacyRoute } from '../data/apps.js'
import { PolicyArticle } from './PolicyArticle.jsx'

export function PolicyModal({ app, onClose, onCopyUrl, copiedSlug }) {
  const dialogRef = useRef(null)
  const bodyRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const titleId = useId()

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (app) {
      if (!dialog.open) {
        dialog.showModal()
      }
      if (bodyRef.current) {
        bodyRef.current.scrollTop = 0
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [app])

  // Keep React state synced with native Escape / backdrop dismissal, and add a
  // pointer bounding-box fallback for browsers without closedBy="any" support.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleNativeClose = () => {
      onCloseRef.current()
    }
    dialog.addEventListener('close', handleNativeClose)

    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype
    const handlePointerFallback = (event) => {
      if (!dialog.open) return
      if (event.clientX === 0 && event.clientY === 0) return
      const rect = dialog.getBoundingClientRect()
      const clickedOutside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      if (clickedOutside) {
        dialog.close()
      }
    }

    if (!supportsClosedBy) {
      dialog.addEventListener('pointerdown', handlePointerFallback)
    }

    return () => {
      dialog.removeEventListener('close', handleNativeClose)
      if (!supportsClosedBy) {
        dialog.removeEventListener('pointerdown', handlePointerFallback)
      }
    }
  }, [])

  if (!app) {
    return (
      <dialog
        ref={dialogRef}
        className="policy-dialog"
        closedby="any"
        aria-labelledby={titleId}
      />
    )
  }

  const isCopied = copiedSlug === app.slug

  return (
    <dialog
      ref={dialogRef}
      className="policy-dialog"
      closedby="any"
      aria-labelledby={titleId}
      style={{ '--card-accent': app.accent }}
    >
      <div className="policy-dialog__header">
        <div className="policy-dialog__identity">
          <img
            className="policy-dialog__logo"
            src={getLogoPath(app.slug, import.meta.env.BASE_URL)}
            alt=""
            width={44}
            height={44}
          />
          <div>
            <h1 className="policy-dialog__title" id={titleId}>
              {app.name} Privacy Policy
            </h1>
            <p className="policy-dialog__pkg">{app.packageId}</p>
          </div>
        </div>

        <div className="policy-dialog__controls">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => onCopyUrl(app)}
          >
            {isCopied ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <Copy size={16} aria-hidden="true" />
            )}
            <span>{isCopied ? 'Copied' : 'Copy Link'}</span>
          </button>

          <Link
            className="btn btn--secondary"
            to={getPrivacyRoute(app.slug)}
            onClick={() => dialogRef.current?.close()}
          >
            <ExternalLink size={16} aria-hidden="true" />
            <span>Open Page</span>
          </Link>

          <button
            type="button"
            className="btn btn--icon"
            onClick={() => dialogRef.current?.close()}
            aria-label={`Close ${app.name} privacy policy dialog`}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref={bodyRef} className="policy-dialog__body">
        <PolicyArticle app={app} />
      </div>
    </dialog>
  )
}
