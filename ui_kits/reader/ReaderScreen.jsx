// Reader screen — PDF page view with top bar, page canvas, bottom toolbar,
// search overlay, AND the full signing flow:
//   ⋮ menu → Firmar → capture (upload+bg-removal / draw) → place on page → save/send.
(function () {
  const e = React.createElement;
  const { useState, useRef, useEffect } = React;
  const { Lucide, DocPage } = window.ReaderKit;

  function TopBar({ doc, onBack, onSearch, onMore }) {
    const { IconButton } = window.PDFViewerDesignSystem_a39cce;
    return e("div", { style: { display: "flex", alignItems: "center", gap: "var(--space-2)", padding: "var(--space-2)", borderBottom: "1px solid var(--border-subtle)", background: "var(--surface-card)" } },
      e(IconButton, { label: "Atrás", onClick: onBack }, e(Lucide, { n: "arrow-left" })),
      e("div", { style: { flex: 1, minWidth: 0 } },
        e("div", { style: { fontWeight: "var(--fw-semibold)", fontSize: "var(--fs-body)", color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, doc.title),
        e("div", { style: { fontFamily: "var(--font-mono)", fontSize: "var(--fs-micro)", color: "var(--text-tertiary)" } }, doc.size + " · " + doc.pages + " páginas")),
      e(IconButton, { label: "Buscar", onClick: onSearch }, e(Lucide, { n: "search" })),
      e(IconButton, { label: "Más opciones", onClick: onMore }, e(Lucide, { n: "more-vertical" }))
    );
  }

  function MoreMenu({ onClose, onSign }) {
    const items = [
      { icon: "pen-tool", label: "Firmar", action: onSign, accent: true },
      { icon: "bookmark", label: "Marcadores" },
      { icon: "printer", label: "Imprimir" },
      { icon: "info", label: "Propiedades" },
    ];
    return e("div", { style: { position: "absolute", inset: 0, zIndex: 25 }, onClick: onClose },
      e("div", { className: "pv-anim-pop", style: { position: "absolute", top: 8, right: 8, minWidth: 210, background: "var(--surface-card)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-lg)", border: "1px solid var(--border-subtle)", padding: "var(--space-2)" }, onClick: (ev) => ev.stopPropagation() },
        items.map((it) =>
          e("button", {
            key: it.label,
            onClick: () => { onClose(); it.action && it.action(); },
            style: {
              display: "flex", alignItems: "center", gap: "var(--space-3)", width: "100%", textAlign: "left",
              padding: "var(--space-3)", border: "none", background: "transparent", borderRadius: "var(--radius-sm)",
              cursor: "pointer", fontFamily: "var(--font-sans)", fontSize: "var(--fs-body)", fontWeight: "var(--fw-medium)",
              color: it.accent ? "var(--brand)" : "var(--text-primary)",
            },
            onMouseEnter: (ev) => ev.currentTarget.style.background = "var(--surface-sunken)",
            onMouseLeave: (ev) => ev.currentTarget.style.background = "transparent",
          },
            e(Lucide, { n: it.icon, size: 18, color: it.accent ? "var(--brand)" : "var(--icon-default)" }),
            it.label)
        )
      )
    );
  }

  function BottomBar({ total, highlight, onToggleHighlight, bookmarked, onToggleBookmark }) {
    const { IconButton } = window.PDFViewerDesignSystem_a39cce;
    return e("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "var(--space-2) var(--space-3)", borderTop: "1px solid var(--border-subtle)", background: "var(--surface-card)" } },
      e(IconButton, { label: "Miniaturas" }, e(Lucide, { n: "layout-grid" })),
      e(IconButton, { label: "Resaltar", active: highlight, onClick: onToggleHighlight }, e(Lucide, { n: "highlighter" })),
      e("div", { style: { fontFamily: "var(--font-mono)", fontSize: "var(--fs-sm)", fontWeight: "var(--fw-medium)", color: "var(--text-secondary)", background: "var(--surface-sunken)", padding: "6px 12px", borderRadius: "var(--radius-full)" } }, "12 / " + total),
      e(IconButton, { label: "Marcador", active: bookmarked, onClick: onToggleBookmark }, e(Lucide, { n: "bookmark", style: bookmarked ? { fill: "currentColor" } : {} })),
      e(IconButton, { label: "Compartir" }, e(Lucide, { n: "share-2" }))
    );
  }

  function SearchOverlay({ onClose }) {
    const { Input, Badge } = window.PDFViewerDesignSystem_a39cce;
    const results = [
      { page: 4, text: "…los ingresos totales crecieron 18% interanual…" },
      { page: 12, text: "…el margen operativo se expandió a 24,1%…" },
      { page: 27, text: "…política de reconocimiento de ingresos…" },
    ];
    return e("div", { style: { position: "absolute", inset: 0, background: "var(--surface-card)", display: "flex", flexDirection: "column", zIndex: 20 } },
      e("div", { style: { display: "flex", gap: "var(--space-2)", alignItems: "center", padding: "var(--space-3)", borderBottom: "1px solid var(--border-subtle)" } },
        e("div", { style: { flex: 1 } }, e(Input, { autoFocus: true, defaultValue: "ingresos", leadingIcon: e(Lucide, { n: "search", size: 16 }) })),
        e("button", { onClick: onClose, style: { border: "none", background: "none", color: "var(--brand)", fontWeight: "var(--fw-semibold)", fontSize: "var(--fs-body)", fontFamily: "var(--font-sans)", cursor: "pointer" } }, "Listo")),
      e("div", { style: { padding: "var(--space-3) var(--space-4)", fontSize: "var(--fs-sm)", color: "var(--text-tertiary)" } }, "3 resultados"),
      results.map((r) =>
        e("div", { key: r.page, onClick: onClose, style: { display: "flex", gap: "var(--space-3)", alignItems: "flex-start", padding: "var(--space-3) var(--space-4)", borderBottom: "1px solid var(--border-subtle)", cursor: "pointer" } },
          e(Badge, { tone: "neutral" }, "p." + r.page),
          e("span", { style: { fontSize: "var(--fs-sm)", color: "var(--text-secondary)", lineHeight: "var(--lh-normal)" } }, r.text))
      )
    );
  }

  function HighlightSheet() {
    const colors = [{ v: "var(--hl-yellow)", on: true }, { v: "var(--hl-green)" }, { v: "var(--hl-blue)" }, { v: "var(--hl-pink)" }];
    return e("div", { style: { position: "absolute", left: 0, right: 0, bottom: 60, display: "flex", justifyContent: "center", zIndex: 15 } },
      e("div", { style: { display: "flex", gap: "var(--space-3)", padding: "var(--space-3) var(--space-4)", background: "var(--surface-card)", borderRadius: "var(--radius-full)", boxShadow: "var(--shadow-lg)", border: "1px solid var(--border-subtle)" } },
        colors.map((c, i) => e("span", { key: i, style: { width: 28, height: 28, borderRadius: "var(--radius-full)", background: c.v, border: c.on ? "2px solid var(--brand)" : "2px solid transparent", boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)", cursor: "pointer" } }))
      )
    );
  }

  // ---- Draggable / resizable placed signature -------------------------------

  function PlacedSignature({ wrapRef, sig, active, onChange, onSelect, onDelete }) {
    const aspect = useRef(3); // w/h fallback
    const [, force] = useState(0);

    useEffect(() => {
      const img = new Image();
      img.onload = () => { aspect.current = img.width / img.height || 3; force((n) => n + 1); };
      img.src = sig.url;
    }, [sig.url]);

    function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

    function startDrag(ev) {
      ev.preventDefault(); ev.stopPropagation();
      onSelect();
      const rect = wrapRef.current.getBoundingClientRect();
      const startT = ev.touches ? ev.touches[0] : ev;
      const sx = startT.clientX, sy = startT.clientY;
      const ox = sig.xPct, oy = sig.yPct;
      const move = (m) => {
        const t = m.touches ? m.touches[0] : m;
        const dxPct = ((t.clientX - sx) / rect.width) * 100;
        const dyPct = ((t.clientY - sy) / rect.height) * 100;
        const hPct = (sig.wPct / aspect.current) * (rect.width / rect.height);
        onChange({ xPct: clamp(ox + dxPct, 0, 100 - sig.wPct), yPct: clamp(oy + dyPct, 0, 100 - hPct) });
      };
      const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
      window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
    }

    function startResize(ev) {
      ev.preventDefault(); ev.stopPropagation();
      onSelect();
      const rect = wrapRef.current.getBoundingClientRect();
      const startT = ev.touches ? ev.touches[0] : ev;
      const sx = startT.clientX;
      const ow = sig.wPct;
      const move = (m) => {
        const t = m.touches ? m.touches[0] : m;
        const dwPct = ((t.clientX - sx) / rect.width) * 100;
        onChange({ wPct: clamp(ow + dwPct, 16, 90) });
      };
      const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
      window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
    }

    return e("div", {
      onPointerDown: startDrag,
      style: {
        position: "absolute", left: sig.xPct + "%", top: sig.yPct + "%", width: sig.wPct + "%",
        cursor: "move", touchAction: "none", zIndex: active ? 9 : 7,
        outline: active ? "1.5px dashed var(--brand)" : "1px solid color-mix(in srgb, var(--brand) 38%, transparent)",
        outlineOffset: 3, borderRadius: 2,
      },
    },
      e("img", { src: sig.url, alt: "Firma", draggable: false, style: { width: "100%", display: "block", pointerEvents: "none" } }),
      active && e("span", {
        onPointerDown: startResize,
        style: { position: "absolute", right: -9, bottom: -9, width: 18, height: 18, borderRadius: "50%", background: "var(--brand)", border: "2px solid #fff", boxShadow: "var(--shadow-sm)", cursor: "nwse-resize", touchAction: "none" },
      }),
      active && e("button", {
        onPointerDown: (ev) => ev.stopPropagation(),
        onClick: (ev) => { ev.stopPropagation(); onDelete(); },
        "aria-label": "Eliminar firma",
        style: { position: "absolute", right: -10, top: -10, width: 22, height: 22, borderRadius: "50%", background: "var(--danger)", color: "#fff", border: "2px solid #fff", boxShadow: "var(--shadow-sm)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 },
      }, e(Lucide, { n: "x", size: 12 }))
    );
  }

  function PlaceBar({ count, onCancel, onAdd, onSave }) {
    const { Button } = window.PDFViewerDesignSystem_a39cce;
    return e("div", { style: { display: "flex", gap: "var(--space-2)", padding: "var(--space-3) var(--space-4)", borderTop: "1px solid var(--border-subtle)", background: "var(--surface-card)" } },
      e(Button, { variant: "ghost", onClick: onCancel }, "Cancelar"),
      e(Button, { variant: "secondary", leadingIcon: e(Lucide, { n: "plus", size: 16 }), onClick: onAdd }, "Añadir"),
      e(Button, { variant: "primary", fullWidth: true, leadingIcon: e(Lucide, { n: "check", size: 16 }), onClick: onSave }, count > 1 ? ("Aplicar " + count + " firmas") : "Aplicar firma")
    );
  }

  // ---- Save / send sheet ----------------------------------------------------

  function SaveSheet({ onClose, onSend, onSave, count }) {
    const { Button } = window.PDFViewerDesignSystem_a39cce;
    const [dest, setDest] = useState("Firmados");
    const folders = [
      { name: "Firmados", note: "Carpeta predeterminada", icon: "folder-check" },
      { name: "Documentos", note: null, icon: "folder" },
      { name: "Descargas", note: null, icon: "folder" },
      { name: "Elegir carpeta…", note: null, icon: "folder-plus", pick: true },
    ];
    return e("div", { style: { position: "absolute", inset: 0, zIndex: 30, background: "var(--surface-overlay)", display: "flex", flexDirection: "column", justifyContent: "flex-end" }, onClick: (ev) => { if (ev.target === ev.currentTarget) onClose(); } },
      e("div", { className: "pv-anim-sheet", style: { background: "var(--surface-card)", borderTopLeftRadius: "var(--radius-2xl)", borderTopRightRadius: "var(--radius-2xl)", padding: "var(--space-5) var(--space-5) var(--space-6)", boxShadow: "var(--shadow-xl)" } },
        e("div", { style: { width: 36, height: 5, borderRadius: 3, background: "var(--border-strong)", margin: "0 auto var(--space-4)" } }),
        e("div", { style: { fontSize: "var(--fs-h3)", fontWeight: "var(--fw-bold)", color: "var(--text-primary)", marginBottom: 2 } }, "Documento firmado"),
        e("div", { style: { fontSize: "var(--fs-sm)", color: "var(--text-tertiary)", marginBottom: "var(--space-4)" } }, (count > 1 ? count + " firmas aplicadas. " : "") + "Guárdalo en el teléfono o envíalo."),
        e("div", { style: { display: "flex", flexDirection: "column", gap: "var(--space-2)", marginBottom: "var(--space-5)" } },
          folders.map((f) => {
            const sel = dest === f.name;
            return e("button", {
              key: f.name,
              onClick: () => setDest(f.name),
              style: {
                display: "flex", alignItems: "center", gap: "var(--space-3)", width: "100%", textAlign: "left",
                padding: "var(--space-3)", borderRadius: "var(--radius-md)", cursor: "pointer", fontFamily: "var(--font-sans)",
                border: "1px solid " + (sel ? "var(--brand)" : "var(--border-subtle)"),
                background: sel ? "var(--brand-subtle)" : "var(--surface-card)", transition: "var(--transition-control)",
              },
            },
              e(Lucide, { n: f.icon, size: 20, color: sel ? "var(--brand)" : "var(--icon-default)" }),
              e("span", { style: { flex: 1 } },
                e("span", { style: { display: "block", fontWeight: "var(--fw-semibold)", fontSize: "var(--fs-body)", color: "var(--text-primary)" } }, f.name),
                f.note && e("span", { style: { display: "block", fontSize: "var(--fs-caption)", color: "var(--text-tertiary)" } }, f.note)),
              sel && !f.pick && e(Lucide, { n: "check", size: 18, color: "var(--brand)" })
            );
          })
        ),
        e("div", { style: { display: "flex", gap: "var(--space-3)" } },
          e(Button, { variant: "secondary", fullWidth: true, leadingIcon: e(Lucide, { n: "send", size: 16 }), onClick: onSend }, "Enviar"),
          e(Button, { variant: "primary", fullWidth: true, leadingIcon: e(Lucide, { n: "download", size: 16 }), onClick: () => onSave(dest) }, "Guardar")
        )
      )
    );
  }

  function Toast({ text }) {
    return e("div", { style: { position: "absolute", left: 0, right: 0, bottom: 78, display: "flex", justifyContent: "center", zIndex: 40, pointerEvents: "none" } },
      e("div", { className: "pv-anim-pop", style: { display: "flex", alignItems: "center", gap: 8, background: "var(--surface-inverse)", color: "var(--text-on-inverse)", padding: "10px 16px", borderRadius: "var(--radius-full)", boxShadow: "var(--shadow-lg)", fontSize: "var(--fs-sm)", fontWeight: "var(--fw-medium)" } },
        e(Lucide, { n: "check-circle-2", size: 16, color: "var(--brand)" }), text)
    );
  }

  // ---- Reader ---------------------------------------------------------------

  function ReaderScreen({ doc, onBack }) {
    const [searching, setSearching] = useState(false);
    const [highlight, setHighlight] = useState(false);
    const [bookmarked, setBookmarked] = useState(false);
    const [menu, setMenu] = useState(false);
    const [capturing, setCapturing] = useState(false);
    const [placed, setPlaced] = useState([]); // [{ id, url, xPct, yPct, wPct }]
    const [activeId, setActiveId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [toast, setToast] = useState(null);
    const wrapRef = useRef(null);
    const toastTimer = useRef(null);

    function showToast(text) {
      setToast(text);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(null), 2600);
    }
    function onCaptured(url) {
      setCapturing(false);
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setPlaced((p) => { const k = p.length % 3; return [...p, { id, url, xPct: 26 + k * 7, yPct: 54 + k * 8, wPct: 40 }]; });
      setActiveId(id);
    }
    function updateSig(id, partial) { setPlaced((p) => p.map((it) => (it.id === id ? { ...it, ...partial } : it))); }
    function deleteSig(id) {
      setPlaced((p) => {
        const n = p.filter((it) => it.id !== id);
        setActiveId(n.length ? n[n.length - 1].id : null);
        return n;
      });
    }
    function cancelPlacing() { setPlaced([]); setActiveId(null); }
    function finishSign(message) { setSaving(false); cancelPlacing(); showToast(message); }

    const placing = placed.length > 0;

    return e("div", { style: { position: "relative", display: "flex", flexDirection: "column", height: "100%", background: "var(--surface-page)" } },
      e(TopBar, { doc, onBack, onSearch: () => setSearching(true), onMore: () => setMenu(true) }),

      e("div", { style: { flex: 1, overflowY: "auto", display: "flex", justifyContent: "center", padding: "var(--space-5) 0" } },
        e("div", { ref: wrapRef, style: { position: "relative" } },
          e(DocPage, { scale: 1.05, highlight }),
          placed.map((s) => e(PlacedSignature, {
            key: s.id, wrapRef, sig: s, active: s.id === activeId,
            onSelect: () => setActiveId(s.id),
            onChange: (partial) => updateSig(s.id, partial),
            onDelete: () => deleteSig(s.id),
          }))
        )
      ),

      placing
        ? e(PlaceBar, { count: placed.length, onCancel: cancelPlacing, onAdd: () => setCapturing(true), onSave: () => setSaving(true) })
        : e(BottomBar, { total: doc.pages, highlight, onToggleHighlight: () => setHighlight((h) => !h), bookmarked, onToggleBookmark: () => setBookmarked((b) => !b) }),

      placing && e("div", { style: { position: "absolute", left: 0, right: 0, top: 64, display: "flex", justifyContent: "center", zIndex: 9, pointerEvents: "none" } },
        e("div", { style: { background: "var(--surface-inverse)", color: "var(--text-on-inverse)", fontSize: "var(--fs-caption)", padding: "6px 12px", borderRadius: "var(--radius-full)", opacity: 0.92 } }, "Toca una firma para seleccionar · arrastra para mover")),

      highlight && !placing && e(HighlightSheet),
      searching && e(SearchOverlay, { onClose: () => setSearching(false) }),
      menu && e(MoreMenu, { onClose: () => setMenu(false), onSign: () => setCapturing(true) }),
      capturing && e(window.SignFlow.CaptureModal, { onClose: () => setCapturing(false), onDone: onCaptured }),
      saving && e(SaveSheet, {
        count: placed.length,
        onClose: () => setSaving(false),
        onSend: () => finishSign("Documento firmado enviado"),
        onSave: (dest) => finishSign("Guardado en /" + dest),
      }),
      toast && e(Toast, { text: toast })
    );
  }

  window.ReaderScreen = ReaderScreen;
})();
