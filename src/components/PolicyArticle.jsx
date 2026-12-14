import { POLICY_METADATA } from '../data/apps.js'
import { buildAppPrivacyPolicy } from '../data/privacySections.js'

export function PolicyArticle({ app }) {
  const policy = buildAppPrivacyPolicy(app)

  return (
    <div className="policy-article">
      <section aria-label="Privacy Summary at a Glance">
        <h2 className="sr-only">Privacy Summary at a Glance</h2>
        <div className="policy-summary-grid">
          {policy.quickFacts.map((fact) => (
            <div className="policy-fact" key={fact.label}>
              <span className="policy-fact__label">{fact.label}</span>
              <span className="policy-fact__value">{fact.value}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="policy-sections">
        {policy.sections.map((section) => (
          <section className="policy-section-card" key={section.id} aria-labelledby={`${app.slug}-${section.id}`}>
            <h2 className="policy-section-card__heading" id={`${app.slug}-${section.id}`}>
              {section.title}
            </h2>
            {section.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((bullet, index) => (
                  <li key={index}>{bullet}</li>
                ))}
              </ul>
            )}
            {section.closingNote && (
              <p className="policy-section-card__note">{section.closingNote}</p>
            )}
          </section>
        ))}

        <section className="policy-section-card" aria-labelledby={`${app.slug}-manifest-summary`}>
          <h2 className="policy-section-card__heading" id={`${app.slug}-manifest-summary`}>
            8. Verified Technical & Manifest Summary
          </h2>
          <table className="policy-tech-table">
            <tbody>
              <tr>
                <th scope="row">Application Name</th>
                <td>{app.name}</td>
              </tr>
              <tr>
                <th scope="row">Package / Bundle ID</th>
                <td>
                  <code>{app.packageId}</code>
                </td>
              </tr>
              <tr>
                <th scope="row">Supported Platforms</th>
                <td>{POLICY_METADATA.platformSupport.join(' & ')}</td>
              </tr>
              <tr>
                <th scope="row">Effective Date</th>
                <td>{policy.effectiveDate}</td>
              </tr>
              <tr>
                <th scope="row">Android Manifest Permission</th>
                <td>
                  <code>{POLICY_METADATA.androidPermission}</code> (plus external link intent
                  queries only)
                </td>
              </tr>
              <tr>
                <th scope="row">Local Storage Keys</th>
                <td>
                  {POLICY_METADATA.storageKeys.map((entry, index) => (
                    <span key={entry.key}>
                      <code>{entry.key}</code>
                      {index < POLICY_METADATA.storageKeys.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </td>
              </tr>
              <tr>
                <th scope="row">Bundled Offline Dataset</th>
                <td>
                  {app.catalogSummary} across {app.districtCount} districts (
                  {app.remotePhotoCount > 0
                    ? `${app.remotePhotoCount} entries include optional HTTPS listing photo URLs`
                    : '0 remote image URLs in bundled dataset'}
                  )
                </td>
              </tr>
              <tr>
                <th scope="row">Source Repository</th>
                <td>
                  <a href={policy.repoUrl} target="_blank" rel="noopener noreferrer">
                    {policy.repoUrl}
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    </div>
  )
}
