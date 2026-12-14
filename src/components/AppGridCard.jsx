import { Link } from 'react-router-dom'
import { Check, Copy, ExternalLink, FileText } from 'lucide-react'
import { getLogoPath, getPrivacyRoute } from '../data/apps.js'

export function AppGridCard({ app, onOpenModal, onCopyUrl, isCopied }) {
  const standaloneRoute = getPrivacyRoute(app.slug)

  return (
    <article
      className="app-card"
      style={{ '--card-accent': app.accent }}
    >
      <div>
        <div className="app-card__head">
          <div className="app-card__logo-frame">
            <img
              className="app-card__logo"
              src={getLogoPath(app.slug, import.meta.env.BASE_URL)}
              alt={`${app.name} app icon`}
              width={42}
              height={42}
              loading="lazy"
            />
          </div>
          <div className="app-card__titles">
            <span className="app-card__category">{app.category}</span>
            <h2 className="app-card__name">{app.name}</h2>
            <p className="app-card__tagline">{app.tagline}</p>
          </div>
        </div>

        <div className="app-card__meta" style={{ marginTop: 16 }}>
          <code className="app-card__package">{app.packageId}</code>
          <div className="app-card__stats">
            <span>{app.catalogSummary}</span>
            <span aria-hidden="true">·</span>
            <span>{app.districtCount} districts</span>
            <span aria-hidden="true">·</span>
            <span>Zero tracking</span>
          </div>
        </div>
      </div>

      <div className="app-card__actions">
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => onOpenModal(app)}
        >
          <FileText size={16} aria-hidden="true" />
          <span>View Policy</span>
        </button>

        <Link
          className="btn btn--secondary"
          to={standaloneRoute}
          aria-label={`Open dedicated privacy page for ${app.name}`}
        >
          <ExternalLink size={15} aria-hidden="true" />
          <span>/{app.slug}/privacy</span>
        </Link>

        <button
          type="button"
          className="btn btn--icon"
          onClick={() => onCopyUrl(app)}
          aria-label={`Copy standalone privacy URL for ${app.name}`}
          title="Copy privacy policy link"
        >
          {isCopied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        </button>
      </div>
    </article>
  )
}
