// Signature capture flow: choose → upload photo (auto background removal) OR draw.
// Produces a transparent, trimmed PNG dataURL via onDone(dataUrl).
// Background removal + trimming run on a real <canvas>, so the logic ports
// straight to Kotlin (Bitmap pixel pass + bounding-box crop).
(function () {
  const e = React.createElement;
  const { useState, useRef, useEffect } = React;
  const { Lucide } = window.ReaderKit;

  // ---- Image processing -----------------------------------------------------

  // Remove a light/white background: map luminance to alpha, keep dark ink.
  // Returns a canvas (untrimmed).
  function removeBackgroundToCanvas(img) {
    const maxDim = 1100;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0, w, h);
    const id = ctx.getImageData(0, 0, w, h);
    const p = id.data;
    const HI = 205, LO = 110; // luminance thresholds
    for (let i = 0; i < p.length; i += 4) {
      const r = p[i], g = p[i + 1], b = p[i + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const sat = Math.max(r, g, b) - Math.min(r, g, b);
      let a;
      if (lum >= HI) a = 0;
      else if (lum <= LO) a = 255;
      else a = Math.round(((HI - lum) / (HI - LO)) * 255);
      if (sat > 60) a = 255; // colored ink (blue pen) — keep
      p[i + 3] = Math.min(p[i + 3], a);
      if (a > 0) { p[i] = r * 0.82; p[i + 1] = g * 0.82; p[i + 2] = b * 0.82; } // deepen ink
    }
    ctx.putImageData(id, 0, 0);
    return c;
  }

  // Crop a canvas to the bounding box of its non-transparent pixels.
  function trimToDataURL(canvas, pad) {
    pad = pad == null ? 10 : pad;
    const ctx = canvas.getContext("2d");
    const w = canvas.width, h = canvas.height;
    const d = ctx.getImageData(0, 0, w, h).data;
    let minX = w, minY = h, maxX = 0, maxY = 0, found = false;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (d[(y * w + x) * 4 + 3] > 14) {
          found = true;
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
      }
    }
    if (!found) return canvas.toDataURL("image/png");
    minX = Math.max(0, minX - pad); minY = Math.max(0, minY - pad);
    maxX = Math.min(w - 1, maxX + pad); maxY = Math.min(h - 1, maxY + pad);
    const tw = maxX - minX + 1, th = maxY - minY + 1;
    const out = document.createElement("canvas");
    out.width = tw; out.height = th;
    out.getContext("2d").drawImage(canvas, minX, minY, tw, th, 0, 0, tw, th);
    return out.toDataURL("image/png");
  }

  // ---- Recent signatures (persisted) ----------------------------------------

  const RECENTS_KEY = "pdfviewer.recentSignatures";
  function getRecents() { try { return JSON.parse(localStorage.getItem(RECENTS_KEY) || "[]"); } catch (e) { return []; } }
  function saveRecents(arr) { try { localStorage.setItem(RECENTS_KEY, JSON.stringify(arr.slice(0, 8))); } catch (e) {} }
  function addRecent(url) { const a = getRecents().filter((u) => u !== url); const n = [url, ...a].slice(0, 8); saveRecents(n); return n; }
  function removeRecent(url) { const n = getRecents().filter((u) => u !== url); saveRecents(n); return n; }

  const CHECKER = "repeating-conic-gradient(var(--gray-200) 0% 25%, var(--gray-50) 0% 50%) 50% / 14px 14px";

  function RecentsRow({ items, onUse, onDelete }) {
    return e("div", { style: { marginBottom: "var(--space-5)" } },
      e("div", { style: { fontSize: "var(--fs-micro)", fontWeight: "var(--fw-semibold)", letterSpacing: "var(--ls-caps)", textTransform: "uppercase", color: "var(--text-tertiary)", marginBottom: "var(--space-2)" } }, "Recientes"),
      e("div", { style: { display: "flex", gap: "var(--space-3)", overflowX: "auto", paddingBottom: 6, paddingTop: 6 } },
        items.map((url, i) =>
          e("div", { key: i, style: { position: "relative", flex: "none" } },
            e("button", {
              onClick: () => onUse(url),
              "aria-label": "Usar firma reciente",
              style: { width: 84, height: 52, borderRadius: "var(--radius-md)", border: "1px solid var(--border-default)", background: CHECKER, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 6, overflow: "hidden" },
            }, e("img", { src: url, alt: "Firma", style: { maxWidth: "100%", maxHeight: "100%", objectFit: "contain" } })),
            e("button", {
              onClick: () => onDelete(url),
              "aria-label": "Quitar de recientes",
              style: { position: "absolute", top: -7, right: -7, width: 20, height: 20, borderRadius: "50%", background: "var(--surface-inverse)", color: "var(--text-on-inverse)", border: "2px solid var(--surface-card)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 },
            }, e(Lucide, { n: "x", size: 11 }))
          )
        )
      )
    );
  }

  // ---- UI bits --------------------------------------------------------------

  const sheetWrap = {
    position: "absolute", inset: 0, zIndex: 30,
    background: "var(--surface-overlay)",
    display: "flex", flexDirection: "column", justifyContent: "flex-end",
  };
  const sheet = {
    background: "var(--surface-card)",
    borderTopLeftRadius: "var(--radius-2xl)", borderTopRightRadius: "var(--radius-2xl)",
    padding: "var(--space-5) var(--space-5) var(--space-6)",
    boxShadow: "var(--shadow-xl)",
  };
  function Handle() {
    return e("div", { style: { width: 36, height: 5, borderRadius: 3, background: "var(--border-strong)", margin: "0 auto var(--space-4)" } });
  }
  function Title({ children, sub }) {
    return e("div", { style: { marginBottom: "var(--space-4)" } },
      e("div", { style: { fontSize: "var(--fs-h3)", fontWeight: "var(--fw-bold)", color: "var(--text-primary)" } }, children),
      sub && e("div", { style: { fontSize: "var(--fs-sm)", color: "var(--text-tertiary)", marginTop: 2 } }, sub)
    );
  }

  // ---- Choose ---------------------------------------------------------------

  function ChooseOption({ icon, title, desc, onClick }) {
    return e("button", {
      onClick,
      style: {
        display: "flex", alignItems: "center", gap: "var(--space-3)", width: "100%", textAlign: "left",
        padding: "var(--space-4)", borderRadius: "var(--radius-lg)", cursor: "pointer",
        border: "1px solid var(--border-default)", background: "var(--surface-card)",
        fontFamily: "var(--font-sans)", transition: "var(--transition-control)",
      },
      onMouseEnter: (ev) => { ev.currentTarget.style.background = "var(--surface-sunken)"; ev.currentTarget.style.borderColor = "var(--border-strong)"; },
      onMouseLeave: (ev) => { ev.currentTarget.style.background = "var(--surface-card)"; ev.currentTarget.style.borderColor = "var(--border-default)"; },
    },
      e("span", { style: { display: "flex", width: 44, height: 44, borderRadius: "var(--radius-md)", background: "var(--brand-subtle)", color: "var(--brand)", alignItems: "center", justifyContent: "center", flexShrink: 0 } },
        e(Lucide, { n: icon, size: 22 })),
      e("span", { style: { flex: 1 } },
        e("span", { style: { display: "block", fontWeight: "var(--fw-semibold)", fontSize: "var(--fs-body)", color: "var(--text-primary)" } }, title),
        e("span", { style: { display: "block", fontSize: "var(--fs-sm)", color: "var(--text-tertiary)", marginTop: 2 } }, desc)),
      e(Lucide, { n: "chevron-right", size: 18, color: "var(--icon-muted)" })
    );
  }

  // ---- Upload + remove background -------------------------------------------

  function UploadStep({ onBack, onDone }) {
    const fileRef = useRef(null);
    const [status, setStatus] = useState("idle"); // idle | processing | ready | error
    const [result, setResult] = useState(null);
    const { Button } = window.PDFViewerDesignSystem_a39cce;

    function handleFile(file) {
      if (!file) return;
      setStatus("processing"); setResult(null);
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const dataUrl = trimToDataURL(removeBackgroundToCanvas(img));
          setResult(dataUrl); setStatus("ready");
        } catch (err) { setStatus("error"); }
        URL.revokeObjectURL(url);
      };
      img.onerror = () => { setStatus("error"); URL.revokeObjectURL(url); };
      img.src = url;
    }

    const checker = "repeating-conic-gradient(var(--gray-200) 0% 25%, var(--gray-50) 0% 50%) 50% / 18px 18px";

    return e("div", null,
      e(Title, { sub: "Quitamos el fondo automáticamente para superponerla en el PDF." }, "Subir foto de la firma"),
      e("input", { ref: fileRef, type: "file", accept: "image/*", style: { display: "none" }, onChange: (ev) => handleFile(ev.target.files[0]) }),

      e("div", {
        style: {
          height: 190, borderRadius: "var(--radius-lg)", border: "1px dashed var(--border-strong)",
          display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
          background: status === "ready" ? checker : "var(--surface-sunken)", marginBottom: "var(--space-4)",
        },
      },
        status === "idle" && e("div", { style: { textAlign: "center", color: "var(--text-tertiary)", padding: "0 var(--space-6)" } },
          e(Lucide, { n: "image-up", size: 28, color: "var(--icon-muted)", style: { marginBottom: 8 } }),
          e("div", { style: { fontSize: "var(--fs-sm)" } }, "Elige una foto de tu firma sobre papel blanco")),
        status === "processing" && e("div", { style: { textAlign: "center", color: "var(--text-secondary)" } },
          e("div", { style: { width: 26, height: 26, border: "3px solid var(--border-default)", borderTopColor: "var(--brand)", borderRadius: "50%", margin: "0 auto 10px", animation: "pv-spin 0.8s linear infinite" } }),
          e("div", { style: { fontSize: "var(--fs-sm)" } }, "Quitando el fondo…")),
        status === "ready" && e("img", { src: result, alt: "Firma", style: { maxWidth: "82%", maxHeight: "82%", objectFit: "contain" } }),
        status === "error" && e("div", { style: { textAlign: "center", color: "var(--danger)", fontSize: "var(--fs-sm)" } }, "No se pudo procesar la imagen.")
      ),

      status === "ready" && e("div", { style: { display: "flex", alignItems: "center", gap: 6, justifyContent: "center", marginBottom: "var(--space-4)", color: "var(--success)", fontSize: "var(--fs-sm)", fontWeight: "var(--fw-medium)" } },
        e(Lucide, { n: "check-circle-2", size: 16 }), "Fondo eliminado"),

      e("div", { style: { display: "flex", gap: "var(--space-3)" } },
        status === "ready"
          ? [
              e(Button, { key: "re", variant: "secondary", fullWidth: true, onClick: () => fileRef.current.click() }, "Elegir otra"),
              e(Button, { key: "use", variant: "primary", fullWidth: true, onClick: () => onDone(result) }, "Usar firma"),
            ]
          : [
              e(Button, { key: "bk", variant: "ghost", onClick: onBack }, "Atrás"),
              e(Button, { key: "pick", variant: "primary", fullWidth: true, leadingIcon: e(Lucide, { n: "upload", size: 16 }), onClick: () => fileRef.current.click() }, "Elegir foto"),
            ]
      )
    );
  }

  // ---- Draw -----------------------------------------------------------------

  function DrawStep({ onBack, onDone }) {
    const canvasRef = useRef(null);
    const drawing = useRef(false);
    const last = useRef(null);
    const [hasInk, setHasInk] = useState(false);
    const { Button } = window.PDFViewerDesignSystem_a39cce;

    useEffect(() => {
      const canvas = canvasRef.current;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.strokeStyle = "#14181A";

      const pos = (ev) => {
        const r = canvas.getBoundingClientRect();
        const t = ev.touches ? ev.touches[0] : ev;
        return { x: t.clientX - r.left, y: t.clientY - r.top };
      };
      const start = (ev) => { ev.preventDefault(); drawing.current = true; last.current = pos(ev); };
      const move = (ev) => {
        if (!drawing.current) return;
        ev.preventDefault();
        const p = pos(ev);
        ctx.beginPath(); ctx.moveTo(last.current.x, last.current.y); ctx.lineTo(p.x, p.y); ctx.stroke();
        last.current = p; if (!hasInk) setHasInk(true);
      };
      const end = () => { drawing.current = false; };

      canvas.addEventListener("pointerdown", start);
      canvas.addEventListener("pointermove", move);
      window.addEventListener("pointerup", end);
      return () => {
        canvas.removeEventListener("pointerdown", start);
        canvas.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", end);
      };
    }, []); // eslint-disable-line

    function clear() {
      const c = canvasRef.current;
      c.getContext("2d").clearRect(0, 0, c.width, c.height);
      setHasInk(false);
    }
    function done() {
      onDone(trimToDataURL(canvasRef.current, 12));
    }

    return e("div", null,
      e(Title, { sub: "Dibuja tu firma con el dedo. La superponemos transparente." }, "Dibujar firma"),
      e("div", { style: { position: "relative", height: 190, borderRadius: "var(--radius-lg)", border: "1px solid var(--border-default)", background: "#fff", overflow: "hidden", marginBottom: "var(--space-4)" } },
        e("canvas", { ref: canvasRef, style: { width: "100%", height: "100%", touchAction: "none", display: "block", cursor: "crosshair" } }),
        e("div", { style: { position: "absolute", left: 18, right: 18, bottom: 22, borderBottom: "1.5px solid var(--gray-300)", pointerEvents: "none" } }),
        !hasInk && e("div", { style: { position: "absolute", left: 0, right: 0, bottom: 30, textAlign: "center", color: "var(--gray-400)", fontSize: "var(--fs-sm)", pointerEvents: "none" } }, "Firma aquí")
      ),
      e("div", { style: { display: "flex", gap: "var(--space-3)" } },
        e(Button, { variant: "ghost", onClick: onBack }, "Atrás"),
        e(Button, { variant: "secondary", leadingIcon: e(Lucide, { n: "eraser", size: 16 }), onClick: clear, disabled: !hasInk }, "Limpiar"),
        e(Button, { variant: "primary", fullWidth: true, onClick: done, disabled: !hasInk }, "Listo")
      )
    );
  }

  // ---- Modal shell ----------------------------------------------------------

  function CaptureModal({ onClose, onDone }) {
    const [mode, setMode] = useState("choose");
    const [recents, setRecents] = useState(getRecents());

    function useSignature(url) { setRecents(addRecent(url)); onDone(url); }
    function delRecent(url) { setRecents(removeRecent(url)); }

    return e("div", { style: sheetWrap, onClick: (ev) => { if (ev.target === ev.currentTarget) onClose(); } },
      e("div", { style: sheet, className: "pv-anim-sheet" },
        e(Handle),
        mode === "choose" && e("div", null,
          e(Title, { sub: "Elige una firma guardada o añade una nueva." }, "Firmar documento"),
          recents.length > 0 && e(RecentsRow, { items: recents, onUse: useSignature, onDelete: delRecent }),
          e("div", { style: { display: "flex", flexDirection: "column", gap: "var(--space-3)" } },
            e(ChooseOption, { icon: "image-up", title: "Subir foto de la firma", desc: "Le quitamos el fondo automáticamente", onClick: () => setMode("upload") }),
            e(ChooseOption, { icon: "pen-tool", title: "Dibujar firma", desc: "Dibújala sobre fondo blanco", onClick: () => setMode("draw") })
          )
        ),
        mode === "upload" && e(UploadStep, { onBack: () => setMode("choose"), onDone: useSignature }),
        mode === "draw" && e(DrawStep, { onBack: () => setMode("choose"), onDone: useSignature })
      )
    );
  }

  window.SignFlow = { CaptureModal, removeBackgroundToCanvas, trimToDataURL };
})();
