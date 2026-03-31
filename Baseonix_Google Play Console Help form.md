# Baseonix — Google Play Console Help form (draft answers)

Reference: codebase review (`package.json`, `app.config.js`, `app/`, `store/`, `utils/pdfHtml.ts`, `downloadImages.js`). App name **Baseonix**, package `com.archibaseltd.baseonix`. Descriptive answers are capped at **700 characters** each.

---

## Your app’s core functionality

### 1. Does your app function differently based on a user’s geolocation or language? If yes, why? *

**Suggested answer:** No.

**Optional longer explanation (if the form allows detail, under 700 characters):**

No. The app does not use geolocation: fine/coarse location permissions are explicitly blocked in `app.config.js`, and there is no GPS or region-based logic in the code. The user interface is English only; there is no in-app language selector or localized string bundles. PDF order summaries format dates with a fixed `en-GB` locale for consistency; that is not tied to the user’s country or device language for app behavior.

---

### 2. Have you uploaded all Proof of Permission for any intellectual property that appears in your app? *

**Suggested answer:** Answer **Yes** only after you attach evidence in Console; otherwise **No** and upload before submission.

**What to prepare (under 700 characters):**

Catalog, onboarding, blog, and hero images are sourced from **Unsplash** via `downloadImages.js` (Unsplash License; retain proof such as license text, download records, or photographer attribution as required by Unsplash). **Lucide** icons are MIT-licensed. **Expo/React Native** and other npm dependencies use their published open-source licenses. App icon and company branding should be documented as owned or licensed by **ARCHI BASE LTD**. Keep screenshots or PDFs of licenses and, for Unsplash, compliance with their terms.

---

## User data, 3rd party code, and SDKs

### 3. What SDKs does your app use and why? *

**Suggested answer (under 700 characters):**

**Expo SDK 54** and **React Native** provide the runtime and UI. **Expo** supplies navigation (expo-router), splash, images, gradients, haptics, PDF print/share, linking, in-app browser, system UI, fonts, constants, and Android build config. **React Navigation** implements tabs and drawer. **Async Storage** and **Zustand** store local state. **Lucide** icons; **Reanimated**, **Gesture Handler**, **Screens**, **Safe Area**, **SVG**, **Worklets** for UI. **No** ads, analytics, or social-login SDKs in `package.json`.

---

### 4. Explain how you ensure that any 3rd party code and SDKs used in your app comply with our policies. *

**Suggested answer (under 700 characters):**

Dependencies are declared only in `package.json` and installed from the npm registry; versions are pinned to Expo-compatible releases. We use the official Expo and React Native toolchain (EAS Build / documented workflow) and do not embed unaudited binary SDKs from unknown sources. Open-source packages are used under their published licenses (MIT, BSD, Apache-2.0, etc.). The app does not integrate ads or optional analytics SDKs in the current codebase. Native release builds use minification and ProGuard rules via `expo-build-properties`. We review dependency updates before release and follow Google Play’s Developer Program Policies and data safety disclosures for the shipped build.

---

## Content and demo

### 5. Intellectual property

Use this section in Console to list assets (photos, logo, fonts, icons). **Summary:** Unsplash-sourced JPEGs (see Q2), MIT-licensed Lucide icons, bundled fonts via Expo, owned/company branding for logo and trade name.

---

### 6. Please select the statement that applies to you: *

**Suggested selection:** Choose the option that matches your legal situation—typically **you own or have rights to all content** you ship, **or** a mix of owned content plus properly licensed third-party material (Unsplash, open-source icons, Expo/React Native stack). Do **not** select a statement that claims zero third-party content if you rely on Unsplash and open-source libraries; pick the option that allows licensed third-party use and attach proof (Q2).

---

### 7. Please upload a video demo of your app *

**Suggested answer:** Google requires **you** to record and upload the file.

**Script hints (under 700 characters):**

Record a 1–3 minute screen capture (Android device or emulator): launch app, complete or skip onboarding, show home catalog, open a product or service detail, add items to the order list, open Profile (optional), go to Orders, generate a PDF/share sheet, show Settings (theme/haptics). Narrate or use on-screen text in English. Export MP4 per Play’s size limits. This demonstrates core functionality: catalog browsing, cart, local profile, PDF request summary—no login or cloud account required for the main flow.

---

## Developer account and core functionality (repeat)

### 8. Did somebody register this developer account on your behalf? If so, please explain why. *

**Suggested answer:** If **you** registered the account: **No.**

If an agency or colleague registered it for your organization, answer **Yes** and explain in under 700 characters, e.g.: “Our [role] created the Play Console account for ARCHI BASE LTD to publish company apps; I am the authorized owner.” (Adjust to your facts.)

---

### 9. Does your app function differently based on a user’s geolocation or language? If yes, why? *

**Same as question 1** — copy the same answer.

---

### 10. Have you uploaded all Proof of Permission for any intellectual property that appears in your app? *

**Same as question 2** — copy the same answer once uploads are complete.

---

## Quick reference (not for submission)

| Topic | Finding in codebase |
|--------|---------------------|
| Login / account wall | **No** cloud login; optional local profile; onboarding is first-run only, not authentication. |
| Geolocation | **Not used**; permissions blocked. |
| Language | **English UI**; PDF dates use fixed `en-GB` in `formatPdfLocaleDateTime`. |
| Third-party IP in assets | **Unsplash** photos in `downloadImages.js`; **Lucide** icons; **logo** as your asset. |

---

*Draft aligned with repository review: April 1, 2026. Verify answers against your shipping build and legal advice before publishing.*
