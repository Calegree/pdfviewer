// Shared bits for the PDFViewer reader UI kit.
// Exposes a fake document "page" and sample data on window.
(function () {
  const Lucide = ({ n, size = 20, color, style }) =>
    React.createElement("i", { "data-lucide": n, style: { width: size, height: size, color, ...style } });

  // A realistic-looking rendered PDF page (text memo). Pure presentation.
  function DocPage({ scale = 1, highlight = false }) {
    const line = (w, faded) => ({
      height: 7 * scale,
      width: w,
      borderRadius: 2,
      background: faded ? "var(--gray-200)" : "var(--gray-300)",
    });
    return React.createElement(
      "div",
      {
        style: {
          background: "#fff",
          width: 300 * scale,
          padding: 28 * scale,
          boxShadow: "var(--page-shadow)",
          borderRadius: 2,
          display: "flex",
          flexDirection: "column",
          gap: 10 * scale,
        },
      },
      React.createElement("div", { style: { ...line("55%", false), height: 16 * scale, background: "var(--gray-700)" } }),
      React.createElement("div", { style: { ...line("38%", true), height: 9 * scale, marginBottom: 8 * scale } }),
      ...["92%", "98%", "85%", "95%"].map((w, i) =>
        React.createElement("div", { key: "a" + i, style: line(w, false) })
      ),
      React.createElement("div", {
        style: {
          ...line(highlight ? "70%" : "60%", false),
          background: highlight ? "var(--hl-yellow)" : "var(--gray-300)",
          height: 7 * scale,
        },
      }),
      ...["97%", "78%"].map((w, i) =>
        React.createElement("div", { key: "b" + i, style: line(w, false) })
      ),
      React.createElement("div", { style: { height: 12 * scale } }),
      ...["90%", "96%", "88%", "50%"].map((w, i) =>
        React.createElement("div", { key: "c" + i, style: line(w, false) })
      )
    );
  }

  const DOCS = [
    { id: 1, title: "Q3 Financial Report", pages: 348, size: "2.4 MB", when: "2m ago", sync: "synced", notes: 12, starred: true },
    { id: 2, title: "Lease Agreement — Final", pages: 14, size: "880 KB", when: "Yesterday", sync: "synced", notes: 3, starred: false },
    { id: 3, title: "Onboarding Handbook 2026", pages: 52, size: "5.1 MB", when: "Mar 4", sync: "offline", notes: 0, starred: true },
    { id: 4, title: "Travel Itinerary", pages: 6, size: "320 KB", when: "Mar 1", sync: "synced", notes: 1, starred: false },
  ];

  window.ReaderKit = { Lucide, DocPage, DOCS };
})();
