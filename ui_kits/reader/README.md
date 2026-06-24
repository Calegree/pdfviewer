# Reader UI Kit (mobile)

High-fidelity recreation of the PDFViewer mobile app — the core surface of the
product. Built entirely from the design-system primitives (`Button`,
`IconButton`, `Input`, `Card`, `Badge`, `Avatar`, `ProgressBar`) plus Lucide
icons, themed with the global tokens.

## Open
`index.html` — interactive, rendered inside a 390×844 iPhone frame.

## Flow
1. **Library** — search, `Recent / All / Starred` filter pills, document rows
   (mini page thumbnail, title, mono metadata, sync + notes badges). Tap a row →
2. **Reader** — top bar (back · title · search · more), the rendered page on the
   `--surface-page` canvas, bottom toolbar (thumbnails · highlight · `12 / 348`
   page pill · bookmark · share).
   - Tap **search** → full-screen search overlay with page-anchored results.
   - Tap **highlight** → the tool activates (emerald) and a color sheet appears;
     a line on the page becomes highlighted.
   - Tap **bookmark** → fills.
   - Tap **⋮ → Firmar** → opens the **signing flow** (below).

## Signing flow (Firmar)
`⋮` menu → **Firmar** opens a bottom sheet with two paths:
- **Subir foto de la firma** — pick an image; the background is removed
  **automatically on a `<canvas>`** (luminance→alpha pass, keeps dark/colored
  ink, then crops to the ink's bounding box) and shown on a transparency
  checkerboard, ready to overlay.
- **Dibujar firma** — draw on a white canvas (pointer events); exported as a
  trimmed transparent PNG.

The resulting signature is dropped onto the page as a **draggable, resizable**
overlay (drag to move, corner handle to scale, red × to delete). You can place
**multiple signatures** anywhere on the page — tap one to select it, **Añadir**
adds another. Every signature you draw or upload is saved to **Recientes**
(persisted in `localStorage`), shown as a thumbnail carousel in the sheet so you
can reuse it with one tap. **Aplicar firma(s)** → the **save sheet**: pick a
destination folder (**Firmados** is the default, plus Documentos / Descargas /
Elegir carpeta…) and **Guardar**, or **Enviar** the signed document. A toast
confirms.

### Porting to Kotlin
The two canvas routines in `SignFlow.jsx` map directly to Android:
- `removeBackgroundToCanvas` → a `Bitmap` pixel pass (per-pixel luminance →
  alpha; keep `sat > 60` colored ink).
- `trimToDataURL` → bounding-box crop of non-transparent pixels.
The placement math is percentage-based, so it's resolution-independent.
- Recents are persisted under `localStorage["pdfviewer.recentSignatures"]` (array
  of PNG data-URLs, max 8) → in Android, store the bitmaps in app storage /
  Room and show them in the picker.

## Files
- `shared.jsx` — `ReaderKit`: the fake rendered `DocPage`, sample `DOCS`, the `Lucide` helper.
- `LibraryScreen.jsx` — `window.LibraryScreen`.
- `ReaderScreen.jsx` — `window.ReaderScreen` (+ search overlay, highlight sheet, ⋮ menu, signature placement, save sheet, toast).
- `SignFlow.jsx` — `window.SignFlow`: the capture modal (choose / upload+bg-removal / draw) and the reusable `removeBackgroundToCanvas` + `trimToDataURL` helpers.

## Notes
Screens are cosmetic recreations — no real PDF parsing. The "page" is styled
placeholder text built to read like a financial report.
