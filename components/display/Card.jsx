import React from "react";

/**
 * Card — the base surface container. 1px border + soft shadow.
 * `interactive` adds hover lift for tappable cards (document tiles).
 */
export function Card({
  interactive = false,
  padding = "var(--space-4)",
  as = "div",
  style = {},
  children,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const Tag = as;

  const base = {
    background: "var(--surface-card)",
    border: "1px solid var(--border-subtle)",
    borderRadius: "var(--radius-lg)",
    boxShadow: interactive && hover ? "var(--shadow-md)" : "var(--shadow-xs)",
    padding,
    transition: "var(--transition-control)",
    transform: interactive && hover ? "translateY(-2px)" : "translateY(0)",
    cursor: interactive ? "pointer" : "default",
    ...style,
  };

  return (
    <Tag
      style={base}
      onMouseEnter={() => interactive && setHover(true)}
      onMouseLeave={() => interactive && setHover(false)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
