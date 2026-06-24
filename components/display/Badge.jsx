import React from "react";

const TONES = {
  neutral: { bg: "var(--surface-sunken)", fg: "var(--text-secondary)", bd: "var(--border-default)" },
  brand:   { bg: "var(--brand-subtle)", fg: "var(--brand)", bd: "transparent" },
  success: { bg: "var(--success-subtle)", fg: "var(--success)", bd: "transparent" },
  warning: { bg: "var(--warning-subtle)", fg: "var(--warning)", bd: "transparent" },
  danger:  { bg: "var(--danger-subtle)", fg: "var(--danger)", bd: "transparent" },
  info:    { bg: "var(--info-subtle)", fg: "var(--info)", bd: "transparent" },
};

/**
 * Badge — a small status / count pill.
 */
export function Badge({
  tone = "neutral",
  variant = "soft",
  size = "md",
  dot = false,
  style = {},
  children,
  ...rest
}) {
  const t = TONES[tone] || TONES.neutral;
  const small = size === "sm";

  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: "var(--space-1)",
    height: small ? "18px" : "22px",
    padding: small ? "0 var(--space-2)" : "0 var(--space-3)",
    fontFamily: "var(--font-sans)",
    fontSize: small ? "var(--fs-micro)" : "var(--fs-caption)",
    fontWeight: "var(--fw-semibold)",
    letterSpacing: "var(--ls-snug)",
    lineHeight: 1,
    borderRadius: "var(--radius-full)",
    whiteSpace: "nowrap",
    ...(variant === "outline"
      ? { background: "transparent", color: t.fg, border: `1px solid ${t.bd === "transparent" ? t.fg : t.bd}` }
      : { background: t.bg, color: t.fg, border: "1px solid transparent" }),
    ...style,
  };

  return (
    <span style={base} {...rest}>
      {dot && (
        <span style={{ width: "6px", height: "6px", borderRadius: "var(--radius-full)", background: "currentColor" }} />
      )}
      {children}
    </span>
  );
}
