import React from "react";

/**
 * Switch — instant-apply on/off toggle.
 */
export function Switch({
  checked = false,
  onChange,
  label,
  disabled = false,
  style = {},
  ...rest
}) {
  const track = {
    position: "relative",
    width: "44px",
    height: "26px",
    borderRadius: "var(--radius-full)",
    background: checked ? "var(--brand)" : "var(--border-strong)",
    transition: "background-color var(--dur-normal) var(--ease-standard)",
    flexShrink: 0,
  };
  const knob = {
    position: "absolute",
    top: "3px",
    left: "3px",
    width: "20px",
    height: "20px",
    borderRadius: "var(--radius-full)",
    background: "#fff",
    boxShadow: "var(--shadow-sm)",
    transform: checked ? "translateX(18px)" : "translateX(0)",
    transition: "transform var(--dur-normal) var(--ease-out)",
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
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.checked, e)}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
        {...rest}
      />
      <span style={track} aria-hidden="true">
        <span style={knob} />
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
