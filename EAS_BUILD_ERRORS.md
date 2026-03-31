# EAS Build Errors & Solutions

This document lists the errors encountered during the EAS build process and their solutions.

## 1. EAS Credentials Permission Error
**Error:** `Entity not authorized` when running `eas credentials`  
**Description:** Permission denied when trying to access EAS project with wrong account  
**Solution:** Set correct `projectId` in `app.config.js` under `extra.eas.projectId` or run `eas init` with correct account

## 2. Expo Build Properties Plugin Error
**Error:** `PluginError: Failed to resolve plugin for module "expo-build-properties"`  
**Description:** Plugin not found during production build  
**Solution:** Moved `expo-build-properties` from `devDependencies` to `dependencies` in `package.json`

## 3. Path Alias Resolution Error
**Error:** `Unable to resolve module @/contexts/ThemeContext` or `@/components/haptic-tab`  
**Description:** Metro bundler cannot resolve `@/` path aliases during EAS build  
**Solution:** 
- Added `experiments.tsconfigPaths: true` in `app.config.js`
- Set `baseUrl: "."` in `tsconfig.json`
- Created `babel.config.js` with `babel-plugin-module-resolver`
- Moved `babel-plugin-module-resolver` to `dependencies`

## 4. Blog Syntax Error
**Error:** `SyntaxError: 'import' and 'export' may only appear at the top level`  
**Description:** Extraneous code in `blog.tsx` causing syntax error  
**Solution:** Removed hardcoded blog data array that was left after refactoring

## 5. Expo Doctor Warnings
**Error:** Multiple warnings from `expo doctor`  
**Description:** Package version mismatches and configuration issues  
**Solution:** 
- Ran `npx expo install --fix` to update package versions
- Removed `@expo/config-plugins` from dependencies (use `expo/config-plugins` directly)

## 6. NODE_ENV Production Warning
**Error:** Warning about `NODE_ENV=production` in build profile  
**Description:** Informational message about production-only package installation  
**Solution:** Removed `env.NODE_ENV: "production"` from production build profile in `eas.json`

## 7. Version Code Warning
**Error:** `android.versionCode field in app config is ignored when version source is set to remote`  
**Description:** Version code ignored when using remote version source  
**Solution:** 
- Changed `appVersionSource` from `"remote"` to `"local"` in `eas.json`
- Removed `versionCode` from `app.config.js` (or set `autoIncrement: false`)

## 8. Babel Plugin Module Resolver Missing
**Error:** `Cannot find module 'babel-plugin-module-resolver'`  
**Description:** Babel plugin not available during build process  
**Solution:** Moved `babel-plugin-module-resolver` from `devDependencies` to `dependencies` in `package.json`

## Key Takeaways

- **Build-time dependencies:** Plugins and tools used during build must be in `dependencies`, not `devDependencies`
- **Path aliases:** Require multiple configuration layers (TypeScript, Metro, Babel) for EAS builds
- **Version management:** Use `appVersionSource: "local"` for manual version control
- **Package versions:** Always run `expo doctor` and `npx expo install --fix` before building

## 9. Configuration applied in this repository (Baseonix)

The following aligns with the solutions above and avoids the listed failures:

| Topic | What was done |
|--------|----------------|
| **Single Expo config** | `app.json` replaced by `app.config.js` (name **Baseonix**, Android package `com.archibaseltd.baseonix`, `versionCode` with **`cli.appVersionSource`: `local`** in `eas.json`) |
| **expo-build-properties** | In **`dependencies`**, configured for **compile/target SDK 35**, **R8** (`enableMinifyInReleaseBuilds`), **resource shrink**, **`networkInspector`: false**, **`extraProguardRules`** from `proguard-rules.pro` |
| **Path aliases (`@/`)** | `babel-plugin-module-resolver` in **`dependencies`**, `babel.config.js` alias, **`experiments.tsconfigPaths`: true**, **`baseUrl`** in `tsconfig.json` |
| **EAS CLI** | **Do not** add `eas-cli` as a project dependency (expo-doctor warns). Use **`npx eas-cli`** for builds |
| **Navigation** | `@react-navigation/drawer` pinned to the version range Expo expects (`^7.5.0`) |
| **Upload hygiene** | **`.easignore`** excludes `.cursor/`, `.vscode/`, `*.sock`, caches, and similar so IDE/socket noise does not enter the EAS archive |
| **Git** | Dedicated repo: **`git init`** in the project root only (not the parent home directory) |

**Android release:** Debuggable builds are **debug** variants; **production** uses **`buildType`: `app-bundle`** (Play Store AAB). R8 minify is enabled via `expo-build-properties` as above.

**First-time EAS:** Run **`npx eas-cli login`** then **`npx eas-cli init`** in this folder to create/link the Expo project and write `extra.eas.projectId` into `app.config.js`. Then: **`npm run eas:build:android`** (or `npx eas-cli build -p android --profile production`).
