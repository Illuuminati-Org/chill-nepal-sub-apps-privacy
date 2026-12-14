import { POLICY_METADATA } from './apps.js'

/**
 * Builds structured, app-specific Privacy Policy data grounded in the static
 * analysis of each ChillNepal Flutter application's manifest, Info.plist,
 * pubspec dependencies, local storage keys, and catalog image configuration.
 */
export function buildAppPrivacyPolicy(app) {
  const repoUrl = `https://github.com/${POLICY_METADATA.organization}/${app.repoName}`

  const photoDescription =
    app.remotePhotoCount > 0
      ? `Of the ${app.catalogSummary} bundled in ${app.name}, ${app.remotePhotoCount} entries currently reference optional external listing photo URLs. When you open a card or detail view that includes a remote image URL, your device requests that image directly over HTTPS without user credentials or tracking tokens.`
      : `All ${app.catalogSummary} currently bundled in ${app.name} operate with zero remote image URLs during normal catalog browsing. If a future catalog update includes optional external listing photos, the app loads those images over HTTPS on demand without attaching user identifiers.`

  return {
    effectiveDate: POLICY_METADATA.effectiveDate,
    publisher: POLICY_METADATA.publisher,
    organization: POLICY_METADATA.organization,
    repoUrl,
    quickFacts: [
      { label: 'Accounts & Sign-In', value: 'None required' },
      { label: 'Personal Data Collected', value: 'None' },
      { label: 'Data Shared or Sold', value: 'Never' },
      { label: 'Ads & Tracking SDKs', value: 'Zero' },
      { label: 'Catalog Mode', value: 'Offline-first' },
      { label: 'User Preferences', value: 'On-device only' },
    ],
    sections: [
      {
        id: 'overview',
        title: '1. Overview and Scope',
        paragraphs: [
          `This Privacy Policy explains how ${POLICY_METADATA.publisher} (${POLICY_METADATA.organization}) handles information in ${app.name} (${app.packageId}) across Android and iOS.`,
          `${app.name} ("${app.tagline}") is built as an offline-first directory featuring ${app.catalogSummary} across ${app.districtCount} districts of Nepal. We do not require account registration, and we do not collect, store on remote servers, rent, or sell personal information.`,
        ],
      },
      {
        id: 'local-storage',
        title: '2. Information Stored Locally on Your Device',
        paragraphs: [
          `${app.name} uses standard operating-system local preferences (SharedPreferences) strictly on your device to remember your personal app state. None of these records leave your phone or tablet or get uploaded to ChillNepal servers.`,
        ],
        bullets: POLICY_METADATA.storageKeys.map(
          (entry) => `${entry.key} — ${entry.purpose}`
        ),
        closingNote:
          'You can erase saved places and Explorer Passport stamps at any time inside the app via More → Clear saved places and stamps, or delete all locally stored data by uninstalling the app.',
      },
      {
        id: 'permissions',
        title: '3. Device Permissions and Platform Access',
        paragraphs: [
          `${app.name} follows a strict least-privilege permission model on both mobile platforms:`,
        ],
        bullets: [
          `Android (${app.packageId}): Declares only ${POLICY_METADATA.androidPermission}, alongside standard intent query declarations (${POLICY_METADATA.androidIntentQueries.join(', ')}) so Android can hand off external URLs, map coordinates, or Play Store pages when you choose to open them.`,
          'Restricted sensors not requested: The Android manifest does not declare fine or coarse location (GPS), camera, microphone, contacts, external media storage, Bluetooth, or background notification permissions.',
          'iOS (Info.plist): Includes no location tracking, camera, photo library, microphone, or App Tracking Transparency (NSUserTrackingUsageDescription) permission prompts.',
        ],
      },
      {
        id: 'network-services',
        title: '4. Network Activity and Third-Party Handoffs',
        paragraphs: [
          `Browsing and filtering ${app.catalogSummary} works completely offline because the dataset is packaged inside the application bundle.`,
          photoDescription,
          'Limited network requests occur only in the following user-initiated or platform-standard cases:',
        ],
        bullets: [
          'Maps & External Websites: When you tap directions, coordinates, or a listing website link, the app opens your chosen Maps application or web browser using standard OS URL intents. Any subsequent interaction is governed by that destination service’s privacy policy.',
          'System Share Sheet: When you tap Share, your operating system’s native share sheet lets you pick an app locally; ChillNepal receives no confirmation of recipients or shared messages.',
          'Google Play In-App Updates (Android): On Android devices installed through Google Play, the app checks Google Play Services on launch/resume and from the More screen (via in_app_update) to detect whether a newer app release is available. This update check is handled directly by Google Play Services under Google’s Privacy Policy.',
        ],
      },
      {
        id: 'sdks',
        title: '5. Advertising, Analytics, and Third-Party SDKs',
        paragraphs: [
          `${app.name} contains zero advertising networks, zero behavioral analytics SDKs, zero third-party crash-telemetry agents, and zero cross-app tracking identifiers. Only essential UI, state management, local preference storage, OS sharing/link handoff, and Android Play update packages are compiled into the app:`,
        ],
        bullets: POLICY_METADATA.verifiedDependencies.map(
          (dep) => `${dep.name} — ${dep.role}`
        ),
      },
      {
        id: 'children',
        title: "6. Children's Privacy",
        paragraphs: [
          `${app.name} is suitable for a general audience. Because the app does not ask for names, email addresses, accounts, location data, or identifiers, no personal information is knowingly collected from children under 13 or any applicable regional minimum age.`,
        ],
      },
      {
        id: 'changes-contact',
        title: '7. Policy Updates and Developer Contact',
        paragraphs: [
          `We may revise this policy when introducing new capabilities in future releases of ${app.name}. The effective date at the top of this page reflects the latest verified revision (currently ${POLICY_METADATA.effectiveDate}), and the same summary is shipped offline inside the app under More → Privacy Policy.`,
          `If you have questions about ${app.name} or wish to inspect public documentation and release notices, reach us through the developer contact listed on the Google Play / App Store page for ${app.packageId} or open an issue in the public repository: ${repoUrl}.`,
        ],
      },
    ],
  }
}
