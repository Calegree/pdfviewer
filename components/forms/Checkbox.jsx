import React from "react";

/**
 * Checkbox — square selection control with an emerald checked state.
 */
export function Checkbox({
  checked = false,
  onChange,
  label,
  disabled = false,
  style = {},
  ...rest
}) {
  const box = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "20px",
    height: "20px",
    borderRadius: "var(--radius-xs)",
    border: `1.5px solid ${checked ? "var(--brand)" : "var(--border-strong)"}`,
    background: checked ? "var(--brand)" : "var(--surface-card)",
    color: "var(--on-brand)",
    transition: "var(--transition-control)",
    flexShrink: 0,
  };

  return (
    <label
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-3)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        fontFamily: "var(--font-sans)",
        fontSize: "var(--fs-body)",
        color: "var(--text-primary)",
        userSelect: "none",
        ...style,
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.checked, e)}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
        {...rest}
      />
      <span style={box} aria-hidden="true">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
          style={{ transform: checked ? "scale(1)" : "scale(0)", transition: "transform var(--dur-fast) var(--ease-out)" }}>
          <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
