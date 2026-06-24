import React from "react";

const SIZES = {
  sm: { height: "var(--control-sm)", padding: "0 var(--space-3)", font: "var(--fs-sm)", gap: "var(--space-2)", radius: "var(--radius-sm)" },
  md: { height: "var(--control-md)", padding: "0 var(--space-4)", font: "var(--fs-body)", gap: "var(--space-2)", radius: "var(--radius-md)" },
  lg: { height: "var(--control-lg)", padding: "0 var(--space-5)", font: "var(--fs-body-lg)", gap: "var(--space-3)", radius: "var(--radius-md)" },
};

const VARIANTS = {
  primary: {
    background: "var(--brand)",
    color: "var(--on-brand)",
    border: "1px solid transparent",
  },
  secondary: {
    background: "var(--surface-card)",
    color: "var(--text-primary)",
    border: "1px solid var(--border-default)",
  },
  ghost: {
    background: "transparent",
    color: "var(--text-primary)",
    border: "1px solid transparent",
  },
  danger: {
    background: "var(--danger)",
    color: "#fff",
    border: "1px solid transparent",
  },
};

/**
 * Button — the primary action control.
 */
export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  leadingIcon = null,
  trailingIcon = null,
  disabled = false,
  type = "button",
  style = {},
  children,
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const v = VARIANTS[variant] || VARIANTS.primary;

  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    height: s.height,
    minWidth: s.height,
    padding: s.padding,
    width: fullWidth ? "100%" : "auto",
    fontFamily: "var(--font-sans)",
    fontSize: s.font,
    fontWeight: "var(--fw-semibold)",
    letterSpacing: "var(--ls-snug)",
    lineHeight: 1,
    borderRadius: s.radius,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "var(--transition-control)",
    whiteSpace: "nowrap",
    userSelect: "none",
    ...v,
    ...style,
  };

  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);

  if (!disabled && hover) {
    if (variant === "primary") base.background = "var(--brand-hover)";
    else if (variant === "danger") base.background = "var(--danger-hover)";
    else if (variant === "secondary") base.borderColor = "var(--border-strong)";
    else if (variant === "ghost") base.background = "var(--surface-sunken)";
  }
  if (!disabled && active) {
    base.transform = "scale(0.97)";
    if (variant === "primary") base.background = "var(--brand-active)";
  }

  return (
    <button
      type={type}
      disabled={disabled}
      style={base}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      {...rest}
    >
      {leadingIcon}
      {children != null && <span>{children}</span>}
      {trailingIcon}
    </button>
  );
}
