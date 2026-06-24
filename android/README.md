# PDFViewer — Android (Jetpack Compose)

Native Kotlin rewrite of the `ui_kits/reader` web prototype. Same design
(emerald + cool-gray tokens, Hanken Grotesk type scale, the library → reader →
sign flow), but rendered natively with Jetpack Compose and **real PDF reading**
via `android.graphics.pdf.PdfRenderer` — no WebView, no React, no Babel.

## Why this is faster than the HTML version
- No browser engine, no runtime JSX/Babel compilation, no React reconciler.
- Pages are decoded by the platform PDF renderer straight into `Bitmap`s and
  drawn on the GPU.
- Signature background-removal / trim run as native `Bitmap` pixel passes
  (`SignatureImage.kt`) instead of `<canvas>` `getImageData` loops.
- `LazyColumn` only composes/renders visible pages, so even a 300-page document
  scrolls smoothly.

## Open & run
This needs the standard Android toolchain (it is not built here):

1. **Android Studio** (Koala / Ladybug or newer) → *Open* the `android/` folder.
   Studio provisions Gradle automatically and you can Run on a device/emulator.
2. Or from the command line, generate the Gradle wrapper once, then build:
   ```
   gradle wrapper --gradle-version 8.9
   ./gradlew installDebug
   ```
   (The binary `gradle/wrapper/gradle-wrapper.jar` is intentionally not checked
   in; the command above creates it. `gradle-wrapper.properties` is already here.)

Requirements: JDK 17, Android SDK 34, minSdk 24.

## How it maps to the web kit
| Web (`ui_kits/reader`)        | Android |
|-------------------------------|---------|
| `index.html` phone frame      | the real device — `MainActivity` + `AppRoot` |
| `LibraryScreen.jsx`           | `ui/library/LibraryScreen.kt` (+ `LibraryViewModel`) |
| `ReaderScreen.jsx`            | `ui/reader/ReaderScreen.kt` |
| fake `DocPage`                | real pages via `data/PdfRenderSession.kt` (`PdfRenderer`) |
| `SignFlow.jsx` canvas routines| `ui/sign/SignatureImage.kt` (`removeBackground` + `trim`) |
| `localStorage` recents        | `ui/sign/SignatureRecents.kt` (PNGs in app storage) |
| DS primitives (`Button`, …)   | `ui/components/*` |
| `tokens/*.css`                | `ui/theme/*` (`Color`, `Type`, `Dimens`, `Theme`) |

## Real documents
- The library opens real PDFs through the Storage Access Framework
  (`ACTION_OPEN_DOCUMENT`). Read grants are persisted, so reopened docs survive
  app restarts. The app also handles `VIEW` intents for `application/pdf`.
- Thumbnails and pages are rendered from the actual file.
- **Search** is still cosmetic: `PdfRenderer` exposes no text layer. To make it
  real, add a text-extraction library (e.g. PdfBox-Android / iText) and feed
  results into `SearchOverlay`.

## Restoring the exact brand fonts (optional)
`Type.kt` falls back to the system sans/mono so the project builds with zero
extra setup. To use **Hanken Grotesk** + **JetBrains Mono** exactly:
1. Add `implementation("androidx.compose.ui:ui-text-google-fonts")`.
2. In Android Studio add a *Downloadable Font* (this generates
   `res/values/font_certs.xml`).
3. Point `SansFamily` / `MonoFamily` in `Type.kt` at the `GoogleFont` provider.

## Notes
- Highlight tool: tap a page in highlight mode to drop a colored marker (the
  color sheet picks the shade) — a real annotation, stored per page in memory.
- Signatures are draggable/resizable overlays placed on the current page, with
  percentage-based coordinates so they stay correct at any zoom/size.
