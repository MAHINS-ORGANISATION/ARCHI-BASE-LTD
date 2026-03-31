# Baseonix — Android permissions

The following list reflects the **merged manifest** produced for this Expo/React Native project (Expo SDK 54) after configuration merges. Your exact release build may be verified with Android Studio or `aapt` / Play Console’s **App bundle explorer** after upload.

## Declared permissions (release-oriented build)

| Permission | Typical purpose in this stack |
|------------|--------------------------------|
| `android.permission.INTERNET` | Declared by the React Native / Expo baseline. The app’s core flows (local catalog, profile, cart, PDF) do not rely on a publisher backend for those features; the permission is commonly present in RN templates. |
| `android.permission.VIBRATE` | Used for haptic-style feedback via `expo-haptics` when enabled in settings. |
| `android.permission.READ_EXTERNAL_STORAGE` | May be requested by dependencies (for example sharing or file handling) depending on Android version and dependency merge rules. |
| `android.permission.WRITE_EXTERNAL_STORAGE` | Legacy write access for storage-related operations on older API levels; behavior evolves with Android scoped storage. |
| `android.permission.SYSTEM_ALERT_WINDOW` | Often merged from React Native / Expo tooling overlays (for example debug or system UI interactions). Confirm in your final bundle if your policy requires listing every residual permission. |

## `queries` (not a permission)

The manifest includes a `<queries>` entry for `https` URLs so the system can resolve **VIEW** intents (for example opening links in a browser). This is **not** a permission grant.

## Explicitly removed (blocked in app config)

These are stripped from the merged manifest via `tools:node="remove"` in `app.config.js`:

- `ACCESS_COARSE_LOCATION` / `ACCESS_FINE_LOCATION`  
- `CAMERA`  
- `RECORD_AUDIO`  
- `READ_CONTACTS` / `WRITE_CONTACTS`  
- `READ_CALENDAR` / `WRITE_CALENDAR`  
- `READ_PHONE_STATE`  
- `READ_CALL_LOG`  
- `READ_SMS` / `SEND_SMS`  
- `BODY_SENSORS`  
- `ACTIVITY_RECOGNITION`  

## iOS

This document focuses on **Android**. For App Store Connect, review the **Info.plist** capabilities and usage descriptions after an iOS prebuild or EAS build.

---

*Generated from project configuration review: April 1, 2026.*
