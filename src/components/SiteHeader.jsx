import { ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="container site-header__inner">
        <Link className="brand-link" to="/">
          <span className="brand-link__mark" aria-hidden="true">
            <ShieldCheck size={20} strokeWidth={2.2} />
          </span>
          <span className="brand-link__text">
            <span className="brand-link__title">ChillNepal Privacy Center</span>
            <span className="brand-link__subtitle">Illuuminati-Org · 16 Apps</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          <Link className="nav-pill" to="/">
            All 16 Policies
          </Link>
          <span className="verified-badge">
            <ShieldCheck size={15} aria-hidden="true" />
            Zero Tracking SDKs
          </span>
        </nav>
      </div>
    </header>
  )
}
