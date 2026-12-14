import { useEffect } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Copy, Printer } from 'lucide-react'
import { PolicyArticle } from '../components/PolicyArticle.jsx'
import { APPS, findAppBySlug, getLogoPath, getPrivacyRoute, POLICY_METADATA } from '../data/apps.js'

export function PrivacyPage({ onCopyUrl, copiedSlug }) {
  const { slug } = useParams()
  const navigate = useNavigate()
  const app = findAppBySlug(slug)

  useEffect(() => {
    if (app) {
      document.title = `Privacy Policy — ${app.name} | ChillNepal`
    } else {
      document.title = 'Privacy Policy Not Found | ChillNepal'
    }
    window.scrollTo({ top: 0 })
  }, [app])

  if (!app) {
    return (
      <div className="reading-container standalone-page">
        <div className="empty-state">
          <h1 className="standalone-hero__title">Privacy Policy Not Found</h1>
          <p className="empty-state__text" style={{ marginTop: 10 }}>
            We could not find an application matching "{slug}". Choose one of the 16 verified
            ChillNepal apps below:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 20 }}>
            {APPS.map((item) => (
              <Link className="nav-pill" key={item.slug} to={getPrivacyRoute(item.slug)}>
                {item.name}
              </Link>
            ))}
          </div>
          <Link className="btn btn--primary" to="/">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Return to All 16 Policies</span>
          </Link>
        </div>
      </div>
    )
  }

  // Canonicalize slug variations (e.g. /adventure-nepal/privacy -> /adventurenepal/privacy).
  if (slug !== app.slug) {
    return <Navigate to={getPrivacyRoute(app.slug)} replace />
  }

  const isCopied = copiedSlug === app.slug

  return (
    <div className="reading-container standalone-page">
      <div className="breadcrumb-bar">
        <nav className="breadcrumb-nav" aria-label="Breadcrumb">
          <Link className="btn btn--secondary" to="/">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>All 16 Policies</span>
          </Link>
        </nav>

        <div className="app-switcher">
          <label className="app-switcher__label" htmlFor="app-switcher-select">
            Switch app:
          </label>
          <select
            id="app-switcher-select"
            className="app-switcher__select"
            value={app.slug}
            onChange={(event) => navigate(getPrivacyRoute(event.target.value))}
          >
            {APPS.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name} ({item.packageId})
              </option>
            ))}
          </select>
        </div>
      </div>

      <article style={{ '--card-accent': app.accent }}>
        <header className="standalone-hero">
          <div className="standalone-hero__identity">
            <img
              className="standalone-hero__logo"
              src={getLogoPath(app.slug, import.meta.env.BASE_URL)}
              alt={`${app.name} app icon`}
              width={64}
              height={64}
            />
            <div>
              <p className="standalone-hero__eyebrow">
                {POLICY_METADATA.publisher} · Effective {POLICY_METADATA.effectiveDate}
              </p>
              <h1 className="standalone-hero__title">Privacy Policy for {app.name}</h1>
              <p className="standalone-hero__meta">
                Package ID: <code>{app.packageId}</code> · "{app.tagline}"
              </p>
            </div>
          </div>

          <div className="standalone-hero__actions">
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
              <span>{isCopied ? 'Link Copied' : 'Copy Policy URL'}</span>
            </button>

            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => window.print()}
            >
              <Printer size={16} aria-hidden="true" />
              <span>Print</span>
            </button>
          </div>
        </header>

        <PolicyArticle app={app} />
      </article>
    </div>
  )
}
