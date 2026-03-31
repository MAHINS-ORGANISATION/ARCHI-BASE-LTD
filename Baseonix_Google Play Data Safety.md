# Baseonix — Google Play Data Safety (guidance)

This note is a practical guide for completing the **Data safety** section in Google Play Console for the Baseonix app (`com.archibaseltd.baseonix`), based on how the app is implemented: **no developer-operated backend**, **no in-app analytics SDKs**, and **user content kept on the device** unless the user shares it through the system share sheet.

## Summary recommendation

- **Does your app collect or share the required user data types?** In most cases you can answer that the app **does not collect or share** user data **with the developer or third-party services** for analytics, advertising, or account management, because profile, preferences, cart, and generated PDFs are **stored locally** and are **not transmitted** to servers controlled by the publisher for those purposes.
- **Data collected** in Play’s sense means data **sent off the device** to you or a third party. Local-only storage in AsyncStorage does not, by itself, count as “collection” in that sense—provided you do not sync it to your servers.
- **Google Play** itself may offer optional diagnostics and crash reporting to developers through the Play Console; that is separate from your app’s code and is governed by Google’s terms. Disclose that if you enable Play-provided reporting.

## Data types you typically do **not** need to declare (for this codebase)

- **Location** — Location permissions are explicitly blocked in app configuration; the app does not request fine or coarse location.
- **Contacts, calendar, SMS, call log, phone state, camera, microphone, body sensors, activity recognition** — Blocked in configuration; not used.
- **Advertising ID** — No ad SDKs are integrated in the project dependencies as shipped.

## Data you may still describe in your privacy materials (local-only)

If Play asks about data **handled** in a way that includes on-device storage, be accurate:

- **Personal info (optional, user-entered):** Name, email, phone, company (and similar fields) can be entered in the profile and used in generated PDFs. This stays on the device unless the user exports or shares content.
- **App activity (local):** Saved preferences such as onboarding completion, theme, haptics, cart lines, and order-related selections are stored locally for app functionality.

Align your answers with your published privacy policy: **local-first**, **no publisher server collection** for those items.

## Security and practices (typical choices)

- **Encryption in transit:** If your app does not send user profile or order data to your own servers, you generally indicate that **user data of that kind is not transmitted** by the app. Third-party networks are not involved for that core flow.
- **Data deletion:** Users can remove data by clearing app storage or uninstalling; mention that uninstall deletes local app data unless the OS keeps backups (device-dependent).

## Permissions vs Data safety

Declaring Android **permissions** in the manifest is separate from the **Data safety** questionnaire. Listing `INTERNET` or storage-related permissions does not automatically mean you “collect” those categories of personal data—you answer based on **what data is actually transmitted or shared** by your app logic and SDKs.

## Checklist before publishing

1. Confirm the shipping build matches this codebase (no extra SDKs that send data).
2. If you add cloud sync, sign-in, analytics, or crash reporting later, update both **Data safety** and your privacy policy before release.
3. Keep the store listing privacy policy URL consistent with the **Baseonix_Privacy policy** document you publish.

---

*Last aligned with project review: April 1, 2026.*
