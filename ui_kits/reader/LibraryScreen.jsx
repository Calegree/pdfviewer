// Library screen — document list, search, filters.
(function () {
  const { Lucide, DocPage, DOCS } = window.ReaderKit;

  function MiniThumb() {
    return React.createElement(
      "div",
      { style: { width: 46, height: 60, borderRadius: 4, overflow: "hidden", flexShrink: 0, border: "1px solid var(--border-subtle)", display: "flex", justifyContent: "center", alignItems: "flex-start", background: "var(--surface-sunken)" } },
      React.createElement("div", { style: { transform: "scale(0.18)", transformOrigin: "top center", marginTop: 4 } },
        React.createElement(DocPage, { scale: 1 }))
    );
  }

  function DocRow({ doc, onOpen }) {
    const { Card, Badge } = window.PDFViewerDesignSystem_a39cce;
    const dot = doc.sync === "synced" ? "success" : "warning";
    return React.createElement(
      Card,
      { interactive: true, padding: "var(--space-3)", onClick: () => onOpen(doc), style: { display: "flex", gap: "var(--space-3)", alignItems: "center" } },
      React.createElement(MiniThumb),
      React.createElement(
        "div",
        { style: { flex: 1, minWidth: 0 } },
        React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6 } },
          React.createElement("span", { style: { fontWeight: "var(--fw-semibold)", fontSize: "var(--fs-body)", color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, doc.title),
          doc.starred && React.createElement(Lucide, { n: "star", size: 13, color: "var(--amber-500)", style: { fill: "var(--amber-500)" } })
        ),
        React.createElement("div", { style: { display: "flex", gap: 10, marginTop: 4, fontFamily: "var(--font-mono)", fontSize: "var(--fs-caption)", color: "var(--text-tertiary)" } },
          React.createElement("span", null, doc.pages + " pp"),
          React.createElement("span", null, doc.size),
          React.createElement("span", null, doc.when)
        ),
        React.createElement("div", { style: { display: "flex", gap: 6, marginTop: 8 } },
          React.createElement(Badge, { tone: dot, dot: true, size: "sm" }, doc.sync === "synced" ? "Synced" : "Offline"),
          doc.notes > 0 && React.createElement(Badge, { tone: "info", size: "sm" }, doc.notes + " notes")
        )
      ),
      React.createElement(Lucide, { n: "chevron-right", size: 18, color: "var(--icon-muted)" })
    );
  }

  function LibraryScreen({ onOpen }) {
    const { Input, Avatar } = window.PDFViewerDesignSystem_a39cce;
    const [filter, setFilter] = React.useState("Recent");
    const tabs = ["Recent", "All", "Starred"];
    const list = filter === "Starred" ? DOCS.filter((d) => d.starred) : DOCS;

    return React.createElement(
      "div",
      { style: { display: "flex", flexDirection: "column", height: "100%", background: "var(--surface-app)" } },
      // Header
      React.createElement(
        "div",
        { style: { padding: "var(--space-4) var(--space-4) var(--space-3)", display: "flex", flexDirection: "column", gap: "var(--space-4)" } },
        React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } },
          React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } },
            React.createElement("img", { src: "../../assets/logo-mark.svg", width: 30, height: 30, alt: "" }),
            React.createElement("span", { style: { fontSize: "var(--fs-h1)", fontWeight: "var(--fw-extra)", letterSpacing: "var(--ls-tight)", color: "var(--text-primary)" } }, "Library")
          ),
          React.createElement(Avatar, { name: "Maya Okonkwo", size: "sm" })
        ),
        React.createElement(Input, { leadingIcon: React.createElement(Lucide, { n: "search", size: 16 }), placeholder: "Search documents" }),
        React.createElement("div", { style: { display: "flex", gap: "var(--space-2)" } },
          tabs.map((t) =>
            React.createElement("button", {
              key: t,
              onClick: () => setFilter(t),
              style: {
                height: 32, padding: "0 var(--space-4)", borderRadius: "var(--radius-full)", cursor: "pointer",
                fontFamily: "var(--font-sans)", fontSize: "var(--fs-sm)", fontWeight: "var(--fw-semibold)",
                border: "1px solid " + (filter === t ? "transparent" : "var(--border-default)"),
                background: filter === t ? "var(--brand)" : "transparent",
                color: filter === t ? "var(--on-brand)" : "var(--text-secondary)",
                transition: "var(--transition-control)",
              },
            }, t)
          )
        )
      ),
      // List
      React.createElement("div", { style: { flex: 1, overflowY: "auto", padding: "0 var(--space-4) var(--space-4)", display: "flex", flexDirection: "column", gap: "var(--space-3)" } },
        list.map((d) => React.createElement(DocRow, { key: d.id, doc: d, onOpen }))
      )
    );
  }

  window.LibraryScreen = LibraryScreen;
})();
