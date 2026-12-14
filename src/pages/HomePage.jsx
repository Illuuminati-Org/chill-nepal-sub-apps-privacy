import { useCallback, useEffect, useMemo, useState } from 'react'
import { Search, ShieldCheck, X } from 'lucide-react'
import { AppGridCard } from '../components/AppGridCard.jsx'
import { PolicyModal } from '../components/PolicyModal.jsx'
import { APP_CATEGORIES, APPS, POLICY_METADATA } from '../data/apps.js'

export function HomePage({ onCopyUrl, copiedSlug }) {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Apps')
  const [activeModalApp, setActiveModalApp] = useState(null)
  const [announcedText, setAnnouncedText] = useState('')

  useEffect(() => {
    document.title = 'ChillNepal App Privacy Policies — All 16 Apps'
  }, [])

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase()
    return APPS.filter((app) => {
      const matchesCategory =
        selectedCategory === 'All Apps' || app.category === selectedCategory
      if (!matchesCategory) return false
      if (!q) return true
      return (
        app.name.toLowerCase().includes(q) ||
        app.packageId.toLowerCase().includes(q) ||
        app.slug.toLowerCase().includes(q) ||
        app.tagline.toLowerCase().includes(q) ||
        app.catalogSummary.toLowerCase().includes(q)
      )
    })
  }, [query, selectedCategory])

  // Debounce screen-reader announcements of live filter counts while typing.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setAnnouncedText(`Showing ${filteredApps.length} of ${APPS.length} applications.`)
    }, 350)
    return () => window.clearTimeout(timer)
  }, [filteredApps.length])

  const handleCloseModal = useCallback(() => {
    setActiveModalApp(null)
  }, [])

  return (
    <div className="container">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero__card">
          <div className="hero__eyebrow">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>Verified Privacy Center · Effective {POLICY_METADATA.effectiveDate}</span>
          </div>

          <h1 className="hero__title" id="hero-heading">
            Privacy Policies Across All 16 ChillNepal Apps
          </h1>

          <p className="hero__lead">
            Every ChillNepal mobile guide works offline-first with zero user accounts, zero
            advertising SDKs, zero analytics tracking, and local-only preferences stored strictly on
            your device. Select any application below to inspect its policy in a dialog or open its
            standalone Play Console / App Store URL.
          </p>

          <div className="hero__metrics">
            <div className="metric-tile">
              <span className="metric-tile__value">{APPS.length} Apps</span>
              <span className="metric-tile__label">Independent Android & iOS guides</span>
            </div>
            <div className="metric-tile">
              <span className="metric-tile__value">0 Trackers</span>
              <span className="metric-tile__label">No ads, analytics, or telemetry SDKs</span>
            </div>
            <div className="metric-tile">
              <span className="metric-tile__value">0 Accounts</span>
              <span className="metric-tile__label">No login, email, or cloud sync</span>
            </div>
            <div className="metric-tile">
              <span className="metric-tile__value">Local Storage Only</span>
              <span className="metric-tile__label">Bookmarks, stamps & theme stay on device</span>
            </div>
          </div>
        </div>
      </section>

      <section className="apps-section" aria-labelledby="directory-heading">
        <h2 className="sr-only" id="directory-heading">
          Application Privacy Policies Directory
        </h2>

        <div className="toolbar">
          <div className="toolbar__top">
            <div className="search-field">
              <label className="search-field__label" htmlFor="app-search">
                Filter apps by name, package ID, or topic
              </label>
              <div className="search-input-wrap">
                <Search size={17} className="search-input-wrap__icon" aria-hidden="true" />
                <input
                  id="app-search"
                  type="search"
                  className="search-input"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Adventure Nepal, Mountify, com.illuuminati..."
                />
                {query && (
                  <button
                    type="button"
                    className="search-clear-btn"
                    onClick={() => setQuery('')}
                    aria-label="Clear search query"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <p className="toolbar__count">
              Showing {filteredApps.length} of {APPS.length} apps
            </p>
            <div className="sr-only" aria-live="polite">
              {announcedText}
            </div>
          </div>

          <div className="category-chips" role="group" aria-label="Filter by app category">
            {APP_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className="category-chip"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredApps.length === 0 ? (
          <div className="empty-state">
            <h3 className="empty-state__title">No matching ChillNepal apps found</h3>
            <p className="empty-state__text">
              Try clearing your filter or switching back to All Apps.
            </p>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                setQuery('')
                setSelectedCategory('All Apps')
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="apps-grid">
            {filteredApps.map((app) => (
              <AppGridCard
                key={app.slug}
                app={app}
                onOpenModal={setActiveModalApp}
                onCopyUrl={onCopyUrl}
                isCopied={copiedSlug === app.slug}
              />
            ))}
          </div>
        )}
      </section>

      <PolicyModal
        app={activeModalApp}
        onClose={handleCloseModal}
        onCopyUrl={onCopyUrl}
        copiedSlug={copiedSlug}
      />
    </div>
  )
}
