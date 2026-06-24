import React from "react";

const SIZES = {
  sm: { box: "32px", radius: "var(--radius-sm)" },
  md: { box: "40px", radius: "var(--radius-md)" },
  lg: { box: "48px", radius: "var(--radius-md)" },
};

/**
 * IconButton — a square, icon-only control. The workhorse of the
 * PDF reader toolbar.
 */
export function IconButton({
  size = "md",
  variant = "ghost",
  active = false,
  disabled = false,
  label,
  style = {},
  children,
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const [hover, setHover] = React.useState(false);
  const [pressed, setPressed] = React.useState(false);

  let bg = "transparent";
  let color = "var(--icon-default)";
  let border = "1px solid transparent";

  if (variant === "solid") { bg = "var(--brand)"; color = "var(--on-brand)"; }
  if (variant === "outline") { border = "1px solid var(--border-default)"; }

  if (active) { bg = "var(--brand-subtle)"; color = "var(--brand)"; }
  if (!disabled && hover && variant !== "solid") bg = active ? "var(--brand-subtle-2)" : "var(--surface-sunken)";
  if (!disabled && hover && variant === "solid") bg = "var(--brand-hover)";

  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: s.box,
    height: s.box,
    borderRadius: s.radius,
    background: bg,
    color,
    border,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.4 : 1,
    transition: "var(--transition-control)",
    transform: pressed && !disabled ? "scale(0.92)" : "scale(1)",
    ...style,
  };

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      style={base}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      {...rest}
    >
      {children}
    </button>
  );
}
