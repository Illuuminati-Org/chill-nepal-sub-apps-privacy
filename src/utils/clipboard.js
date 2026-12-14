import { getPrivacyRoute } from '../data/apps.js'

export function buildAbsolutePrivacyUrl(slug) {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '')
  const route = getPrivacyRoute(slug)
  if (typeof window === 'undefined') {
    return `${base}${route}`
  }
  return `${window.location.origin}${base}${route}`
}

export async function copyPrivacyUrl(slug) {
  const url = buildAbsolutePrivacyUrl(slug)
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url)
      return { ok: true, url }
    } catch {
      // Fall through to legacy textarea copy fallback.
    }
  }

  if (typeof document !== 'undefined') {
    const textarea = document.createElement('textarea')
    textarea.value = url
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return { ok: copied, url }
  }

  return { ok: false, url }
}
