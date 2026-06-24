import React from "react";

const SIZES = { xs: 24, sm: 32, md: 40, lg: 56 };
const PALETTE = ["--emerald-600", "--blue-500", "--amber-500", "--gray-600"];

function initials(name = "") {
  const parts = name.trim().split(/\s+/);
  if (!parts[0]) return "?";
  return ((parts[0][0] || "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/**
 * Avatar — circular user image or initials fallback.
 */
export function Avatar({ name = "", src = null, size = "md", style = {}, ...rest }) {
  const px = SIZES[size] || SIZES.md;
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash + name.charCodeAt(i)) % PALETTE.length;
  const color = PALETTE[hash];

  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: px,
    height: px,
    borderRadius: "var(--radius-full)",
    background: src ? "var(--surface-sunken)" : `var(${color})`,
    color: "#fff",
    fontFamily: "var(--font-sans)",
    fontSize: px * 0.4,
    fontWeight: "var(--fw-semibold)",
    overflow: "hidden",
    flexShrink: 0,
    userSelect: "none",
    ...style,
  };

  return (
    <span style={base} {...rest}>
      {src ? (
        <img src={src} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        initials(name)
      )}
    </span>
  );
}
