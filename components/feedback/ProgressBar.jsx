import React from "react";

/**
 * ProgressBar — determinate or indeterminate loading bar. Used for
 * document open/render and uploads.
 */
export function ProgressBar({
  value = null,
  size = "md",
  tone = "brand",
  style = {},
  ...rest
}) {
  const height = size === "sm" ? "4px" : size === "lg" ? "10px" : "6px";
  const indeterminate = value == null;
  const fill = tone === "success" ? "var(--success)" : tone === "warning" ? "var(--warning)" : "var(--brand)";

  const track = {
    position: "relative",
    width: "100%",
    height,
    background: "var(--surface-sunken)",
    borderRadius: "var(--radius-full)",
    overflow: "hidden",
    ...style,
  };

  const bar = indeterminate
    ? {
        position: "absolute",
        height: "100%",
        width: "40%",
        background: fill,
        borderRadius: "var(--radius-full)",
        animation: "pv-progress-indeterminate 1.2s var(--ease-in-out) infinite",
      }
    : {
        height: "100%",
        width: `${Math.max(0, Math.min(100, value))}%`,
        background: fill,
        borderRadius: "var(--radius-full)",
        transition: "width var(--dur-normal) var(--ease-out)",
      };

  return (
    <div
      role="progressbar"
      aria-valuenow={indeterminate ? undefined : value}
      aria-valuemin={0}
      aria-valuemax={100}
      style={track}
      {...rest}
    >
      <style>{"@keyframes pv-progress-indeterminate{0%{left:-40%}100%{left:100%}}"}</style>
      <div style={bar} />
    </div>
  );
}
