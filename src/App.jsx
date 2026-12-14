import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { SiteFooter } from './components/SiteFooter.jsx'
import { SiteHeader } from './components/SiteHeader.jsx'
import { findAppBySlug, getPrivacyRoute } from './data/apps.js'
import { HomePage } from './pages/HomePage.jsx'
import { PrivacyPage } from './pages/PrivacyPage.jsx'
import { copyPrivacyUrl } from './utils/clipboard.js'

function SlugShortcutRedirect() {
  const { slug } = useParams()
  const matched = findAppBySlug(slug)
  if (matched) {
    return <Navigate to={getPrivacyRoute(matched.slug)} replace />
  }
  return <Navigate to="/" replace />
}

function AppShell() {
  const [copiedSlug, setCopiedSlug] = useState('')
  const [toastMessage, setToastMessage] = useState('')
  const toastTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  const handleCopyUrl = useCallback(async (app) => {
    const result = await copyPrivacyUrl(app.slug)
    if (result.ok) {
      setCopiedSlug(app.slug)
      setToastMessage(`Copied privacy URL for ${app.name}`)
    } else {
      setToastMessage(`Direct URL: ${result.url}`)
    }

    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => {
      setCopiedSlug('')
      setToastMessage('')
    }, 2800)
  }, [])

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route
            path="/"
            element={<HomePage onCopyUrl={handleCopyUrl} copiedSlug={copiedSlug} />}
          />
          <Route
            path="/:slug/privacy"
            element={<PrivacyPage onCopyUrl={handleCopyUrl} copiedSlug={copiedSlug} />}
          />
          <Route path="/:slug" element={<SlugShortcutRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <SiteFooter />
      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </>
  )
}

export default function App() {
  const rawBase = import.meta.env.BASE_URL || '/'
  const basename = rawBase === '/' ? '/' : rawBase.replace(/\/+$/, '')

  return (
    <BrowserRouter basename={basename}>
      <AppShell />
    </BrowserRouter>
  )
}
