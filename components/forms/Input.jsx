import React from "react";

/**
 * Input — single-line text field with optional label, icons and helper text.
 */
export function Input({
  label,
  helperText,
  error = false,
  leadingIcon = null,
  trailingIcon = null,
  size = "md",
  disabled = false,
  style = {},
  id,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const reactId = React.useId();
  const inputId = id || reactId;
  const height = size === "sm" ? "var(--control-sm)" : size === "lg" ? "var(--control-lg)" : "var(--control-md)";

  const borderColor = error
    ? "var(--danger)"
    : focus
    ? "var(--border-focus)"
    : "var(--border-default)";

  const wrap = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-2)",
    height,
    padding: "0 var(--space-3)",
    background: disabled ? "var(--surface-sunken)" : "var(--surface-card)",
    border: `1px solid ${borderColor}`,
    borderRadius: "var(--radius-md)",
    boxShadow: focus && !error ? "var(--ring)" : "none",
    transition: "var(--transition-control)",
    opacity: disabled ? 0.6 : 1,
    ...style,
  };

  const input = {
    flex: 1,
    minWidth: 0,
    border: "none",
    outline: "none",
    background: "transparent",
    fontFamily: "var(--font-sans)",
    fontSize: "var(--fs-body)",
    color: "var(--text-primary)",
    height: "100%",
  };

  const iconStyle = { display: "inline-flex", color: "var(--icon-muted)", flexShrink: 0 };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "var(--fs-sm)",
            fontWeight: "var(--fw-semibold)",
            color: "var(--text-secondary)",
          }}
        >
          {label}
        </label>
      )}
      <div style={wrap}>
        {leadingIcon && <span style={iconStyle}>{leadingIcon}</span>}
        <input
          id={inputId}
          disabled={disabled}
          style={input}
          onFocus={(e) => { setFocus(true); rest.onFocus && rest.onFocus(e); }}
          onBlur={(e) => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
          {...rest}
        />
        {trailingIcon && <span style={iconStyle}>{trailingIcon}</span>}
      </div>
      {helperText && (
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "var(--fs-caption)",
            color: error ? "var(--danger)" : "var(--text-tertiary)",
          }}
        >
          {helperText}
        </span>
      )}
    </div>
  );
}
