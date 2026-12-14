import { Link } from 'react-router-dom'
import { POLICY_METADATA } from '../data/apps.js'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p style={{ margin: 0 }}>
          {POLICY_METADATA.publisher} ({POLICY_METADATA.organization}) · Effective{' '}
          {POLICY_METADATA.effectiveDate}. This privacy center itself sets zero cookies and loads no
          analytics trackers.
        </p>
        <div className="site-footer__links">
          <Link to="/">All 16 Policies</Link>
          <a
            href="https://github.com/Illuuminati-Org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Illuuminati-Org on GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
