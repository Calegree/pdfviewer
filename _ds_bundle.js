/* @ds-bundle: {"format":3,"namespace":"PDFViewerDesignSystem_a39cce","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Avatar","sourcePath":"components/display/Avatar.jsx"},{"name":"Badge","sourcePath":"components/display/Badge.jsx"},{"name":"Card","sourcePath":"components/display/Card.jsx"},{"name":"ProgressBar","sourcePath":"components/feedback/ProgressBar.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"c2ddd4d45c4d","components/actions/IconButton.jsx":"c7321356161d","components/display/Avatar.jsx":"d5e132d0f3c0","components/display/Badge.jsx":"6883b3ae2f51","components/display/Card.jsx":"1c556f08a796","components/feedback/ProgressBar.jsx":"4b2cbb912cd3","components/forms/Checkbox.jsx":"ea41164e9dad","components/forms/Input.jsx":"91cc96a5af5e","components/forms/Switch.jsx":"621c140beccf","ui_kits/reader/LibraryScreen.jsx":"aec012d756af","ui_kits/reader/ReaderScreen.jsx":"01375f004584","ui_kits/reader/SignFlow.jsx":"6911168725f5","ui_kits/reader/shared.jsx":"d7504aef3234"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.PDFViewerDesignSystem_a39cce = window.PDFViewerDesignSystem_a39cce || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    height: "var(--control-sm)",
    padding: "0 var(--space-3)",
    font: "var(--fs-sm)",
    gap: "var(--space-2)",
    radius: "var(--radius-sm)"
  },
  md: {
    height: "var(--control-md)",
    padding: "0 var(--space-4)",
    font: "var(--fs-body)",
    gap: "var(--space-2)",
    radius: "var(--radius-md)"
  },
  lg: {
    height: "var(--control-lg)",
    padding: "0 var(--space-5)",
    font: "var(--fs-body-lg)",
    gap: "var(--space-3)",
    radius: "var(--radius-md)"
  }
};
const VARIANTS = {
  primary: {
    background: "var(--brand)",
    color: "var(--on-brand)",
    border: "1px solid transparent"
  },
  secondary: {
    background: "var(--surface-card)",
    color: "var(--text-primary)",
    border: "1px solid var(--border-default)"
  },
  ghost: {
    background: "transparent",
    color: "var(--text-primary)",
    border: "1px solid transparent"
  },
  danger: {
    background: "var(--danger)",
    color: "#fff",
    border: "1px solid transparent"
  }
};

/**
 * Button — the primary action control.
 */
function Button({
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
    ...style
  };
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  if (!disabled && hover) {
    if (variant === "primary") base.background = "var(--brand-hover)";else if (variant === "danger") base.background = "var(--danger-hover)";else if (variant === "secondary") base.borderColor = "var(--border-strong)";else if (variant === "ghost") base.background = "var(--surface-sunken)";
  }
  if (!disabled && active) {
    base.transform = "scale(0.97)";
    if (variant === "primary") base.background = "var(--brand-active)";
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    style: base,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false)
  }, rest), leadingIcon, children != null && /*#__PURE__*/React.createElement("span", null, children), trailingIcon);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    box: "32px",
    radius: "var(--radius-sm)"
  },
  md: {
    box: "40px",
    radius: "var(--radius-md)"
  },
  lg: {
    box: "48px",
    radius: "var(--radius-md)"
  }
};

/**
 * IconButton — a square, icon-only control. The workhorse of the
 * PDF reader toolbar.
 */
function IconButton({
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
  if (variant === "solid") {
    bg = "var(--brand)";
    color = "var(--on-brand)";
  }
  if (variant === "outline") {
    border = "1px solid var(--border-default)";
  }
  if (active) {
    bg = "var(--brand-subtle)";
    color = "var(--brand)";
  }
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
    ...style
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    "aria-pressed": active,
    disabled: disabled,
    style: base,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPressed(false);
    },
    onMouseDown: () => setPressed(true),
    onMouseUp: () => setPressed(false)
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/display/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 56
};
const PALETTE = ["--emerald-600", "--blue-500", "--amber-500", "--gray-600"];
function initials(name = "") {
  const parts = name.trim().split(/\s+/);
  if (!parts[0]) return "?";
  return ((parts[0][0] || "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/**
 * Avatar — circular user image or initials fallback.
 */
function Avatar({
  name = "",
  src = null,
  size = "md",
  style = {},
  ...rest
}) {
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
    ...style
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: base
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : initials(name));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/display/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  neutral: {
    bg: "var(--surface-sunken)",
    fg: "var(--text-secondary)",
    bd: "var(--border-default)"
  },
  brand: {
    bg: "var(--brand-subtle)",
    fg: "var(--brand)",
    bd: "transparent"
  },
  success: {
    bg: "var(--success-subtle)",
    fg: "var(--success)",
    bd: "transparent"
  },
  warning: {
    bg: "var(--warning-subtle)",
    fg: "var(--warning)",
    bd: "transparent"
  },
  danger: {
    bg: "var(--danger-subtle)",
    fg: "var(--danger)",
    bd: "transparent"
  },
  info: {
    bg: "var(--info-subtle)",
    fg: "var(--info)",
    bd: "transparent"
  }
};

/**
 * Badge — a small status / count pill.
 */
function Badge({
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
    ...(variant === "outline" ? {
      background: "transparent",
      color: t.fg,
      border: `1px solid ${t.bd === "transparent" ? t.fg : t.bd}`
    } : {
      background: t.bg,
      color: t.fg,
      border: "1px solid transparent"
    }),
    ...style
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: base
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: "6px",
      height: "6px",
      borderRadius: "var(--radius-full)",
      background: "currentColor"
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/display/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — the base surface container. 1px border + soft shadow.
 * `interactive` adds hover lift for tappable cards (document tiles).
 */
function Card({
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
    ...style
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: base,
    onMouseEnter: () => interactive && setHover(true),
    onMouseLeave: () => interactive && setHover(false)
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Card.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ProgressBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ProgressBar — determinate or indeterminate loading bar. Used for
 * document open/render and uploads.
 */
function ProgressBar({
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
    ...style
  };
  const bar = indeterminate ? {
    position: "absolute",
    height: "100%",
    width: "40%",
    background: fill,
    borderRadius: "var(--radius-full)",
    animation: "pv-progress-indeterminate 1.2s var(--ease-in-out) infinite"
  } : {
    height: "100%",
    width: `${Math.max(0, Math.min(100, value))}%`,
    background: fill,
    borderRadius: "var(--radius-full)",
    transition: "width var(--dur-normal) var(--ease-out)"
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "progressbar",
    "aria-valuenow": indeterminate ? undefined : value,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    style: track
  }, rest), /*#__PURE__*/React.createElement("style", null, "@keyframes pv-progress-indeterminate{0%{left:-40%}100%{left:100%}}"), /*#__PURE__*/React.createElement("div", {
    style: bar
  }));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Checkbox — square selection control with an emerald checked state.
 */
function Checkbox({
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
    flexShrink: 0
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-3)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-body)",
      color: "var(--text-primary)",
      userSelect: "none",
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked, e),
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: box,
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      transform: checked ? "scale(1)" : "scale(0)",
      transition: "transform var(--dur-fast) var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 6L9 17l-5-5",
    stroke: "currentColor",
    strokeWidth: "3.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — single-line text field with optional label, icons and helper text.
 */
function Input({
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
  const borderColor = error ? "var(--danger)" : focus ? "var(--border-focus)" : "var(--border-default)";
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
    ...style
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
    height: "100%"
  };
  const iconStyle = {
    display: "inline-flex",
    color: "var(--icon-muted)",
    flexShrink: 0
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)"
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-sm)",
      fontWeight: "var(--fw-semibold)",
      color: "var(--text-secondary)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, leadingIcon && /*#__PURE__*/React.createElement("span", {
    style: iconStyle
  }, leadingIcon), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    disabled: disabled,
    style: input,
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    }
  }, rest)), trailingIcon && /*#__PURE__*/React.createElement("span", {
    style: iconStyle
  }, trailingIcon)), helperText && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-caption)",
      color: error ? "var(--danger)" : "var(--text-tertiary)"
    }
  }, helperText));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Switch — instant-apply on/off toggle.
 */
function Switch({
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
    flexShrink: 0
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
    transition: "transform var(--dur-normal) var(--ease-out)"
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-3)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      fontFamily: "var(--font-sans)",
      fontSize: "var(--fs-body)",
      color: "var(--text-primary)",
      userSelect: "none",
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked, e),
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: track,
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    style: knob
  })), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// ui_kits/reader/LibraryScreen.jsx
try { (() => {
// Library screen — document list, search, filters.
(function () {
  const {
    Lucide,
    DocPage,
    DOCS
  } = window.ReaderKit;
  function MiniThumb() {
    return React.createElement("div", {
      style: {
        width: 46,
        height: 60,
        borderRadius: 4,
        overflow: "hidden",
        flexShrink: 0,
        border: "1px solid var(--border-subtle)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        background: "var(--surface-sunken)"
      }
    }, React.createElement("div", {
      style: {
        transform: "scale(0.18)",
        transformOrigin: "top center",
        marginTop: 4
      }
    }, React.createElement(DocPage, {
      scale: 1
    })));
  }
  function DocRow({
    doc,
    onOpen
  }) {
    const {
      Card,
      Badge
    } = window.PDFViewerDesignSystem_a39cce;
    const dot = doc.sync === "synced" ? "success" : "warning";
    return React.createElement(Card, {
      interactive: true,
      padding: "var(--space-3)",
      onClick: () => onOpen(doc),
      style: {
        display: "flex",
        gap: "var(--space-3)",
        alignItems: "center"
      }
    }, React.createElement(MiniThumb), React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6
      }
    }, React.createElement("span", {
      style: {
        fontWeight: "var(--fw-semibold)",
        fontSize: "var(--fs-body)",
        color: "var(--text-primary)",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, doc.title), doc.starred && React.createElement(Lucide, {
      n: "star",
      size: 13,
      color: "var(--amber-500)",
      style: {
        fill: "var(--amber-500)"
      }
    })), React.createElement("div", {
      style: {
        display: "flex",
        gap: 10,
        marginTop: 4,
        fontFamily: "var(--font-mono)",
        fontSize: "var(--fs-caption)",
        color: "var(--text-tertiary)"
      }
    }, React.createElement("span", null, doc.pages + " pp"), React.createElement("span", null, doc.size), React.createElement("span", null, doc.when)), React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        marginTop: 8
      }
    }, React.createElement(Badge, {
      tone: dot,
      dot: true,
      size: "sm"
    }, doc.sync === "synced" ? "Synced" : "Offline"), doc.notes > 0 && React.createElement(Badge, {
      tone: "info",
      size: "sm"
    }, doc.notes + " notes"))), React.createElement(Lucide, {
      n: "chevron-right",
      size: 18,
      color: "var(--icon-muted)"
    }));
  }
  function LibraryScreen({
    onOpen
  }) {
    const {
      Input,
      Avatar
    } = window.PDFViewerDesignSystem_a39cce;
    const [filter, setFilter] = React.useState("Recent");
    const tabs = ["Recent", "All", "Starred"];
    const list = filter === "Starred" ? DOCS.filter(d => d.starred) : DOCS;
    return React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "var(--surface-app)"
      }
    },
    // Header
    React.createElement("div", {
      style: {
        padding: "var(--space-4) var(--space-4) var(--space-3)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-4)"
      }
    }, React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }
    }, React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10
      }
    }, React.createElement("img", {
      src: "../../assets/logo-mark.svg",
      width: 30,
      height: 30,
      alt: ""
    }), React.createElement("span", {
      style: {
        fontSize: "var(--fs-h1)",
        fontWeight: "var(--fw-extra)",
        letterSpacing: "var(--ls-tight)",
        color: "var(--text-primary)"
      }
    }, "Library")), React.createElement(Avatar, {
      name: "Maya Okonkwo",
      size: "sm"
    })), React.createElement(Input, {
      leadingIcon: React.createElement(Lucide, {
        n: "search",
        size: 16
      }),
      placeholder: "Search documents"
    }), React.createElement("div", {
      style: {
        display: "flex",
        gap: "var(--space-2)"
      }
    }, tabs.map(t => React.createElement("button", {
      key: t,
      onClick: () => setFilter(t),
      style: {
        height: 32,
        padding: "0 var(--space-4)",
        borderRadius: "var(--radius-full)",
        cursor: "pointer",
        fontFamily: "var(--font-sans)",
        fontSize: "var(--fs-sm)",
        fontWeight: "var(--fw-semibold)",
        border: "1px solid " + (filter === t ? "transparent" : "var(--border-default)"),
        background: filter === t ? "var(--brand)" : "transparent",
        color: filter === t ? "var(--on-brand)" : "var(--text-secondary)",
        transition: "var(--transition-control)"
      }
    }, t)))),
    // List
    React.createElement("div", {
      style: {
        flex: 1,
        overflowY: "auto",
        padding: "0 var(--space-4) var(--space-4)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-3)"
      }
    }, list.map(d => React.createElement(DocRow, {
      key: d.id,
      doc: d,
      onOpen
    }))));
  }
  window.LibraryScreen = LibraryScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/reader/LibraryScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/reader/ReaderScreen.jsx
try { (() => {
// Reader screen — PDF page view with top bar, page canvas, bottom toolbar,
// search overlay, AND the full signing flow:
//   ⋮ menu → Firmar → capture (upload+bg-removal / draw) → place on page → save/send.
(function () {
  const e = React.createElement;
  const {
    useState,
    useRef,
    useEffect
  } = React;
  const {
    Lucide,
    DocPage
  } = window.ReaderKit;
  function TopBar({
    doc,
    onBack,
    onSearch,
    onMore
  }) {
    const {
      IconButton
    } = window.PDFViewerDesignSystem_a39cce;
    return e("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: "var(--space-2)",
        padding: "var(--space-2)",
        borderBottom: "1px solid var(--border-subtle)",
        background: "var(--surface-card)"
      }
    }, e(IconButton, {
      label: "Atrás",
      onClick: onBack
    }, e(Lucide, {
      n: "arrow-left"
    })), e("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, e("div", {
      style: {
        fontWeight: "var(--fw-semibold)",
        fontSize: "var(--fs-body)",
        color: "var(--text-primary)",
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, doc.title), e("div", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: "var(--fs-micro)",
        color: "var(--text-tertiary)"
      }
    }, doc.size + " · " + doc.pages + " páginas")), e(IconButton, {
      label: "Buscar",
      onClick: onSearch
    }, e(Lucide, {
      n: "search"
    })), e(IconButton, {
      label: "Más opciones",
      onClick: onMore
    }, e(Lucide, {
      n: "more-vertical"
    })));
  }
  function MoreMenu({
    onClose,
    onSign
  }) {
    const items = [{
      icon: "pen-tool",
      label: "Firmar",
      action: onSign,
      accent: true
    }, {
      icon: "bookmark",
      label: "Marcadores"
    }, {
      icon: "printer",
      label: "Imprimir"
    }, {
      icon: "info",
      label: "Propiedades"
    }];
    return e("div", {
      style: {
        position: "absolute",
        inset: 0,
        zIndex: 25
      },
      onClick: onClose
    }, e("div", {
      className: "pv-anim-pop",
      style: {
        position: "absolute",
        top: 8,
        right: 8,
        minWidth: 210,
        background: "var(--surface-card)",
        borderRadius: "var(--radius-lg)",
        boxShadow: "var(--shadow-lg)",
        border: "1px solid var(--border-subtle)",
        padding: "var(--space-2)"
      },
      onClick: ev => ev.stopPropagation()
    }, items.map(it => e("button", {
      key: it.label,
      onClick: () => {
        onClose();
        it.action && it.action();
      },
      style: {
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        width: "100%",
        textAlign: "left",
        padding: "var(--space-3)",
        border: "none",
        background: "transparent",
        borderRadius: "var(--radius-sm)",
        cursor: "pointer",
        fontFamily: "var(--font-sans)",
        fontSize: "var(--fs-body)",
        fontWeight: "var(--fw-medium)",
        color: it.accent ? "var(--brand)" : "var(--text-primary)"
      },
      onMouseEnter: ev => ev.currentTarget.style.background = "var(--surface-sunken)",
      onMouseLeave: ev => ev.currentTarget.style.background = "transparent"
    }, e(Lucide, {
      n: it.icon,
      size: 18,
      color: it.accent ? "var(--brand)" : "var(--icon-default)"
    }), it.label))));
  }
  function BottomBar({
    total,
    highlight,
    onToggleHighlight,
    bookmarked,
    onToggleBookmark
  }) {
    const {
      IconButton
    } = window.PDFViewerDesignSystem_a39cce;
    return e("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "var(--space-2) var(--space-3)",
        borderTop: "1px solid var(--border-subtle)",
        background: "var(--surface-card)"
      }
    }, e(IconButton, {
      label: "Miniaturas"
    }, e(Lucide, {
      n: "layout-grid"
    })), e(IconButton, {
      label: "Resaltar",
      active: highlight,
      onClick: onToggleHighlight
    }, e(Lucide, {
      n: "highlighter"
    })), e("div", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: "var(--fs-sm)",
        fontWeight: "var(--fw-medium)",
        color: "var(--text-secondary)",
        background: "var(--surface-sunken)",
        padding: "6px 12px",
        borderRadius: "var(--radius-full)"
      }
    }, "12 / " + total), e(IconButton, {
      label: "Marcador",
      active: bookmarked,
      onClick: onToggleBookmark
    }, e(Lucide, {
      n: "bookmark",
      style: bookmarked ? {
        fill: "currentColor"
      } : {}
    })), e(IconButton, {
      label: "Compartir"
    }, e(Lucide, {
      n: "share-2"
    })));
  }
  function SearchOverlay({
    onClose
  }) {
    const {
      Input,
      Badge
    } = window.PDFViewerDesignSystem_a39cce;
    const results = [{
      page: 4,
      text: "…los ingresos totales crecieron 18% interanual…"
    }, {
      page: 12,
      text: "…el margen operativo se expandió a 24,1%…"
    }, {
      page: 27,
      text: "…política de reconocimiento de ingresos…"
    }];
    return e("div", {
      style: {
        position: "absolute",
        inset: 0,
        background: "var(--surface-card)",
        display: "flex",
        flexDirection: "column",
        zIndex: 20
      }
    }, e("div", {
      style: {
        display: "flex",
        gap: "var(--space-2)",
        alignItems: "center",
        padding: "var(--space-3)",
        borderBottom: "1px solid var(--border-subtle)"
      }
    }, e("div", {
      style: {
        flex: 1
      }
    }, e(Input, {
      autoFocus: true,
      defaultValue: "ingresos",
      leadingIcon: e(Lucide, {
        n: "search",
        size: 16
      })
    })), e("button", {
      onClick: onClose,
      style: {
        border: "none",
        background: "none",
        color: "var(--brand)",
        fontWeight: "var(--fw-semibold)",
        fontSize: "var(--fs-body)",
        fontFamily: "var(--font-sans)",
        cursor: "pointer"
      }
    }, "Listo")), e("div", {
      style: {
        padding: "var(--space-3) var(--space-4)",
        fontSize: "var(--fs-sm)",
        color: "var(--text-tertiary)"
      }
    }, "3 resultados"), results.map(r => e("div", {
      key: r.page,
      onClick: onClose,
      style: {
        display: "flex",
        gap: "var(--space-3)",
        alignItems: "flex-start",
        padding: "var(--space-3) var(--space-4)",
        borderBottom: "1px solid var(--border-subtle)",
        cursor: "pointer"
      }
    }, e(Badge, {
      tone: "neutral"
    }, "p." + r.page), e("span", {
      style: {
        fontSize: "var(--fs-sm)",
        color: "var(--text-secondary)",
        lineHeight: "var(--lh-normal)"
      }
    }, r.text))));
  }
  function HighlightSheet() {
    const colors = [{
      v: "var(--hl-yellow)",
      on: true
    }, {
      v: "var(--hl-green)"
    }, {
      v: "var(--hl-blue)"
    }, {
      v: "var(--hl-pink)"
    }];
    return e("div", {
      style: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 60,
        display: "flex",
        justifyContent: "center",
        zIndex: 15
      }
    }, e("div", {
      style: {
        display: "flex",
        gap: "var(--space-3)",
        padding: "var(--space-3) var(--space-4)",
        background: "var(--surface-card)",
        borderRadius: "var(--radius-full)",
        boxShadow: "var(--shadow-lg)",
        border: "1px solid var(--border-subtle)"
      }
    }, colors.map((c, i) => e("span", {
      key: i,
      style: {
        width: 28,
        height: 28,
        borderRadius: "var(--radius-full)",
        background: c.v,
        border: c.on ? "2px solid var(--brand)" : "2px solid transparent",
        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)",
        cursor: "pointer"
      }
    }))));
  }

  // ---- Draggable / resizable placed signature -------------------------------

  function PlacedSignature({
    wrapRef,
    sig,
    active,
    onChange,
    onSelect,
    onDelete
  }) {
    const aspect = useRef(3); // w/h fallback
    const [, force] = useState(0);
    useEffect(() => {
      const img = new Image();
      img.onload = () => {
        aspect.current = img.width / img.height || 3;
        force(n => n + 1);
      };
      img.src = sig.url;
    }, [sig.url]);
    function clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }
    function startDrag(ev) {
      ev.preventDefault();
      ev.stopPropagation();
      onSelect();
      const rect = wrapRef.current.getBoundingClientRect();
      const startT = ev.touches ? ev.touches[0] : ev;
      const sx = startT.clientX,
        sy = startT.clientY;
      const ox = sig.xPct,
        oy = sig.yPct;
      const move = m => {
        const t = m.touches ? m.touches[0] : m;
        const dxPct = (t.clientX - sx) / rect.width * 100;
        const dyPct = (t.clientY - sy) / rect.height * 100;
        const hPct = sig.wPct / aspect.current * (rect.width / rect.height);
        onChange({
          xPct: clamp(ox + dxPct, 0, 100 - sig.wPct),
          yPct: clamp(oy + dyPct, 0, 100 - hPct)
        });
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    }
    function startResize(ev) {
      ev.preventDefault();
      ev.stopPropagation();
      onSelect();
      const rect = wrapRef.current.getBoundingClientRect();
      const startT = ev.touches ? ev.touches[0] : ev;
      const sx = startT.clientX;
      const ow = sig.wPct;
      const move = m => {
        const t = m.touches ? m.touches[0] : m;
        const dwPct = (t.clientX - sx) / rect.width * 100;
        onChange({
          wPct: clamp(ow + dwPct, 16, 90)
        });
      };
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    }
    return e("div", {
      onPointerDown: startDrag,
      style: {
        position: "absolute",
        left: sig.xPct + "%",
        top: sig.yPct + "%",
        width: sig.wPct + "%",
        cursor: "move",
        touchAction: "none",
        zIndex: active ? 9 : 7,
        outline: active ? "1.5px dashed var(--brand)" : "1px solid color-mix(in srgb, var(--brand) 38%, transparent)",
        outlineOffset: 3,
        borderRadius: 2
      }
    }, e("img", {
      src: sig.url,
      alt: "Firma",
      draggable: false,
      style: {
        width: "100%",
        display: "block",
        pointerEvents: "none"
      }
    }), active && e("span", {
      onPointerDown: startResize,
      style: {
        position: "absolute",
        right: -9,
        bottom: -9,
        width: 18,
        height: 18,
        borderRadius: "50%",
        background: "var(--brand)",
        border: "2px solid #fff",
        boxShadow: "var(--shadow-sm)",
        cursor: "nwse-resize",
        touchAction: "none"
      }
    }), active && e("button", {
      onPointerDown: ev => ev.stopPropagation(),
      onClick: ev => {
        ev.stopPropagation();
        onDelete();
      },
      "aria-label": "Eliminar firma",
      style: {
        position: "absolute",
        right: -10,
        top: -10,
        width: 22,
        height: 22,
        borderRadius: "50%",
        background: "var(--danger)",
        color: "#fff",
        border: "2px solid #fff",
        boxShadow: "var(--shadow-sm)",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 0
      }
    }, e(Lucide, {
      n: "x",
      size: 12
    })));
  }
  function PlaceBar({
    count,
    onCancel,
    onAdd,
    onSave
  }) {
    const {
      Button
    } = window.PDFViewerDesignSystem_a39cce;
    return e("div", {
      style: {
        display: "flex",
        gap: "var(--space-2)",
        padding: "var(--space-3) var(--space-4)",
        borderTop: "1px solid var(--border-subtle)",
        background: "var(--surface-card)"
      }
    }, e(Button, {
      variant: "ghost",
      onClick: onCancel
    }, "Cancelar"), e(Button, {
      variant: "secondary",
      leadingIcon: e(Lucide, {
        n: "plus",
        size: 16
      }),
      onClick: onAdd
    }, "Añadir"), e(Button, {
      variant: "primary",
      fullWidth: true,
      leadingIcon: e(Lucide, {
        n: "check",
        size: 16
      }),
      onClick: onSave
    }, count > 1 ? "Aplicar " + count + " firmas" : "Aplicar firma"));
  }

  // ---- Save / send sheet ----------------------------------------------------

  function SaveSheet({
    onClose,
    onSend,
    onSave,
    count
  }) {
    const {
      Button
    } = window.PDFViewerDesignSystem_a39cce;
    const [dest, setDest] = useState("Firmados");
    const folders = [{
      name: "Firmados",
      note: "Carpeta predeterminada",
      icon: "folder-check"
    }, {
      name: "Documentos",
      note: null,
      icon: "folder"
    }, {
      name: "Descargas",
      note: null,
      icon: "folder"
    }, {
      name: "Elegir carpeta…",
      note: null,
      icon: "folder-plus",
      pick: true
    }];
    return e("div", {
      style: {
        position: "absolute",
        inset: 0,
        zIndex: 30,
        background: "var(--surface-overlay)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end"
      },
      onClick: ev => {
        if (ev.target === ev.currentTarget) onClose();
      }
    }, e("div", {
      className: "pv-anim-sheet",
      style: {
        background: "var(--surface-card)",
        borderTopLeftRadius: "var(--radius-2xl)",
        borderTopRightRadius: "var(--radius-2xl)",
        padding: "var(--space-5) var(--space-5) var(--space-6)",
        boxShadow: "var(--shadow-xl)"
      }
    }, e("div", {
      style: {
        width: 36,
        height: 5,
        borderRadius: 3,
        background: "var(--border-strong)",
        margin: "0 auto var(--space-4)"
      }
    }), e("div", {
      style: {
        fontSize: "var(--fs-h3)",
        fontWeight: "var(--fw-bold)",
        color: "var(--text-primary)",
        marginBottom: 2
      }
    }, "Documento firmado"), e("div", {
      style: {
        fontSize: "var(--fs-sm)",
        color: "var(--text-tertiary)",
        marginBottom: "var(--space-4)"
      }
    }, (count > 1 ? count + " firmas aplicadas. " : "") + "Guárdalo en el teléfono o envíalo."), e("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-2)",
        marginBottom: "var(--space-5)"
      }
    }, folders.map(f => {
      const sel = dest === f.name;
      return e("button", {
        key: f.name,
        onClick: () => setDest(f.name),
        style: {
          display: "flex",
          alignItems: "center",
          gap: "var(--space-3)",
          width: "100%",
          textAlign: "left",
          padding: "var(--space-3)",
          borderRadius: "var(--radius-md)",
          cursor: "pointer",
          fontFamily: "var(--font-sans)",
          border: "1px solid " + (sel ? "var(--brand)" : "var(--border-subtle)"),
          background: sel ? "var(--brand-subtle)" : "var(--surface-card)",
          transition: "var(--transition-control)"
        }
      }, e(Lucide, {
        n: f.icon,
        size: 20,
        color: sel ? "var(--brand)" : "var(--icon-default)"
      }), e("span", {
        style: {
          flex: 1
        }
      }, e("span", {
        style: {
          display: "block",
          fontWeight: "var(--fw-semibold)",
          fontSize: "var(--fs-body)",
          color: "var(--text-primary)"
        }
      }, f.name), f.note && e("span", {
        style: {
          display: "block",
          fontSize: "var(--fs-caption)",
          color: "var(--text-tertiary)"
        }
      }, f.note)), sel && !f.pick && e(Lucide, {
        n: "check",
        size: 18,
        color: "var(--brand)"
      }));
    })), e("div", {
      style: {
        display: "flex",
        gap: "var(--space-3)"
      }
    }, e(Button, {
      variant: "secondary",
      fullWidth: true,
      leadingIcon: e(Lucide, {
        n: "send",
        size: 16
      }),
      onClick: onSend
    }, "Enviar"), e(Button, {
      variant: "primary",
      fullWidth: true,
      leadingIcon: e(Lucide, {
        n: "download",
        size: 16
      }),
      onClick: () => onSave(dest)
    }, "Guardar"))));
  }
  function Toast({
    text
  }) {
    return e("div", {
      style: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 78,
        display: "flex",
        justifyContent: "center",
        zIndex: 40,
        pointerEvents: "none"
      }
    }, e("div", {
      className: "pv-anim-pop",
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        background: "var(--surface-inverse)",
        color: "var(--text-on-inverse)",
        padding: "10px 16px",
        borderRadius: "var(--radius-full)",
        boxShadow: "var(--shadow-lg)",
        fontSize: "var(--fs-sm)",
        fontWeight: "var(--fw-medium)"
      }
    }, e(Lucide, {
      n: "check-circle-2",
      size: 16,
      color: "var(--brand)"
    }), text));
  }

  // ---- Reader ---------------------------------------------------------------

  function ReaderScreen({
    doc,
    onBack
  }) {
    const [searching, setSearching] = useState(false);
    const [highlight, setHighlight] = useState(false);
    const [bookmarked, setBookmarked] = useState(false);
    const [menu, setMenu] = useState(false);
    const [capturing, setCapturing] = useState(false);
    const [placed, setPlaced] = useState([]); // [{ id, url, xPct, yPct, wPct }]
    const [activeId, setActiveId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [toast, setToast] = useState(null);
    const wrapRef = useRef(null);
    const toastTimer = useRef(null);
    function showToast(text) {
      setToast(text);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(null), 2600);
    }
    function onCaptured(url) {
      setCapturing(false);
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setPlaced(p => {
        const k = p.length % 3;
        return [...p, {
          id,
          url,
          xPct: 26 + k * 7,
          yPct: 54 + k * 8,
          wPct: 40
        }];
      });
      setActiveId(id);
    }
    function updateSig(id, partial) {
      setPlaced(p => p.map(it => it.id === id ? {
        ...it,
        ...partial
      } : it));
    }
    function deleteSig(id) {
      setPlaced(p => {
        const n = p.filter(it => it.id !== id);
        setActiveId(n.length ? n[n.length - 1].id : null);
        return n;
      });
    }
    function cancelPlacing() {
      setPlaced([]);
      setActiveId(null);
    }
    function finishSign(message) {
      setSaving(false);
      cancelPlacing();
      showToast(message);
    }
    const placing = placed.length > 0;
    return e("div", {
      style: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "var(--surface-page)"
      }
    }, e(TopBar, {
      doc,
      onBack,
      onSearch: () => setSearching(true),
      onMore: () => setMenu(true)
    }), e("div", {
      style: {
        flex: 1,
        overflowY: "auto",
        display: "flex",
        justifyContent: "center",
        padding: "var(--space-5) 0"
      }
    }, e("div", {
      ref: wrapRef,
      style: {
        position: "relative"
      }
    }, e(DocPage, {
      scale: 1.05,
      highlight
    }), placed.map(s => e(PlacedSignature, {
      key: s.id,
      wrapRef,
      sig: s,
      active: s.id === activeId,
      onSelect: () => setActiveId(s.id),
      onChange: partial => updateSig(s.id, partial),
      onDelete: () => deleteSig(s.id)
    })))), placing ? e(PlaceBar, {
      count: placed.length,
      onCancel: cancelPlacing,
      onAdd: () => setCapturing(true),
      onSave: () => setSaving(true)
    }) : e(BottomBar, {
      total: doc.pages,
      highlight,
      onToggleHighlight: () => setHighlight(h => !h),
      bookmarked,
      onToggleBookmark: () => setBookmarked(b => !b)
    }), placing && e("div", {
      style: {
        position: "absolute",
        left: 0,
        right: 0,
        top: 64,
        display: "flex",
        justifyContent: "center",
        zIndex: 9,
        pointerEvents: "none"
      }
    }, e("div", {
      style: {
        background: "var(--surface-inverse)",
        color: "var(--text-on-inverse)",
        fontSize: "var(--fs-caption)",
        padding: "6px 12px",
        borderRadius: "var(--radius-full)",
        opacity: 0.92
      }
    }, "Toca una firma para seleccionar · arrastra para mover")), highlight && !placing && e(HighlightSheet), searching && e(SearchOverlay, {
      onClose: () => setSearching(false)
    }), menu && e(MoreMenu, {
      onClose: () => setMenu(false),
      onSign: () => setCapturing(true)
    }), capturing && e(window.SignFlow.CaptureModal, {
      onClose: () => setCapturing(false),
      onDone: onCaptured
    }), saving && e(SaveSheet, {
      count: placed.length,
      onClose: () => setSaving(false),
      onSend: () => finishSign("Documento firmado enviado"),
      onSave: dest => finishSign("Guardado en /" + dest)
    }), toast && e(Toast, {
      text: toast
    }));
  }
  window.ReaderScreen = ReaderScreen;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/reader/ReaderScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/reader/SignFlow.jsx
try { (() => {
// Signature capture flow: choose → upload photo (auto background removal) OR draw.
// Produces a transparent, trimmed PNG dataURL via onDone(dataUrl).
// Background removal + trimming run on a real <canvas>, so the logic ports
// straight to Kotlin (Bitmap pixel pass + bounding-box crop).
(function () {
  const e = React.createElement;
  const {
    useState,
    useRef,
    useEffect
  } = React;
  const {
    Lucide
  } = window.ReaderKit;

  // ---- Image processing -----------------------------------------------------

  // Remove a light/white background: map luminance to alpha, keep dark ink.
  // Returns a canvas (untrimmed).
  function removeBackgroundToCanvas(img) {
    const maxDim = 1100;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0, w, h);
    const id = ctx.getImageData(0, 0, w, h);
    const p = id.data;
    const HI = 205,
      LO = 110; // luminance thresholds
    for (let i = 0; i < p.length; i += 4) {
      const r = p[i],
        g = p[i + 1],
        b = p[i + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const sat = Math.max(r, g, b) - Math.min(r, g, b);
      let a;
      if (lum >= HI) a = 0;else if (lum <= LO) a = 255;else a = Math.round((HI - lum) / (HI - LO) * 255);
      if (sat > 60) a = 255; // colored ink (blue pen) — keep
      p[i + 3] = Math.min(p[i + 3], a);
      if (a > 0) {
        p[i] = r * 0.82;
        p[i + 1] = g * 0.82;
        p[i + 2] = b * 0.82;
      } // deepen ink
    }
    ctx.putImageData(id, 0, 0);
    return c;
  }

  // Crop a canvas to the bounding box of its non-transparent pixels.
  function trimToDataURL(canvas, pad) {
    pad = pad == null ? 10 : pad;
    const ctx = canvas.getContext("2d");
    const w = canvas.width,
      h = canvas.height;
    const d = ctx.getImageData(0, 0, w, h).data;
    let minX = w,
      minY = h,
      maxX = 0,
      maxY = 0,
      found = false;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (d[(y * w + x) * 4 + 3] > 14) {
          found = true;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (!found) return canvas.toDataURL("image/png");
    minX = Math.max(0, minX - pad);
    minY = Math.max(0, minY - pad);
    maxX = Math.min(w - 1, maxX + pad);
    maxY = Math.min(h - 1, maxY + pad);
    const tw = maxX - minX + 1,
      th = maxY - minY + 1;
    const out = document.createElement("canvas");
    out.width = tw;
    out.height = th;
    out.getContext("2d").drawImage(canvas, minX, minY, tw, th, 0, 0, tw, th);
    return out.toDataURL("image/png");
  }

  // ---- Recent signatures (persisted) ----------------------------------------

  const RECENTS_KEY = "pdfviewer.recentSignatures";
  function getRecents() {
    try {
      return JSON.parse(localStorage.getItem(RECENTS_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }
  function saveRecents(arr) {
    try {
      localStorage.setItem(RECENTS_KEY, JSON.stringify(arr.slice(0, 8)));
    } catch (e) {}
  }
  function addRecent(url) {
    const a = getRecents().filter(u => u !== url);
    const n = [url, ...a].slice(0, 8);
    saveRecents(n);
    return n;
  }
  function removeRecent(url) {
    const n = getRecents().filter(u => u !== url);
    saveRecents(n);
    return n;
  }
  const CHECKER = "repeating-conic-gradient(var(--gray-200) 0% 25%, var(--gray-50) 0% 50%) 50% / 14px 14px";
  function RecentsRow({
    items,
    onUse,
    onDelete
  }) {
    return e("div", {
      style: {
        marginBottom: "var(--space-5)"
      }
    }, e("div", {
      style: {
        fontSize: "var(--fs-micro)",
        fontWeight: "var(--fw-semibold)",
        letterSpacing: "var(--ls-caps)",
        textTransform: "uppercase",
        color: "var(--text-tertiary)",
        marginBottom: "var(--space-2)"
      }
    }, "Recientes"), e("div", {
      style: {
        display: "flex",
        gap: "var(--space-3)",
        overflowX: "auto",
        paddingBottom: 6,
        paddingTop: 6
      }
    }, items.map((url, i) => e("div", {
      key: i,
      style: {
        position: "relative",
        flex: "none"
      }
    }, e("button", {
      onClick: () => onUse(url),
      "aria-label": "Usar firma reciente",
      style: {
        width: 84,
        height: 52,
        borderRadius: "var(--radius-md)",
        border: "1px solid var(--border-default)",
        background: CHECKER,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 6,
        overflow: "hidden"
      }
    }, e("img", {
      src: url,
      alt: "Firma",
      style: {
        maxWidth: "100%",
        maxHeight: "100%",
        objectFit: "contain"
      }
    })), e("button", {
      onClick: () => onDelete(url),
      "aria-label": "Quitar de recientes",
      style: {
        position: "absolute",
        top: -7,
        right: -7,
        width: 20,
        height: 20,
        borderRadius: "50%",
        background: "var(--surface-inverse)",
        color: "var(--text-on-inverse)",
        border: "2px solid var(--surface-card)",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 0
      }
    }, e(Lucide, {
      n: "x",
      size: 11
    }))))));
  }

  // ---- UI bits --------------------------------------------------------------

  const sheetWrap = {
    position: "absolute",
    inset: 0,
    zIndex: 30,
    background: "var(--surface-overlay)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end"
  };
  const sheet = {
    background: "var(--surface-card)",
    borderTopLeftRadius: "var(--radius-2xl)",
    borderTopRightRadius: "var(--radius-2xl)",
    padding: "var(--space-5) var(--space-5) var(--space-6)",
    boxShadow: "var(--shadow-xl)"
  };
  function Handle() {
    return e("div", {
      style: {
        width: 36,
        height: 5,
        borderRadius: 3,
        background: "var(--border-strong)",
        margin: "0 auto var(--space-4)"
      }
    });
  }
  function Title({
    children,
    sub
  }) {
    return e("div", {
      style: {
        marginBottom: "var(--space-4)"
      }
    }, e("div", {
      style: {
        fontSize: "var(--fs-h3)",
        fontWeight: "var(--fw-bold)",
        color: "var(--text-primary)"
      }
    }, children), sub && e("div", {
      style: {
        fontSize: "var(--fs-sm)",
        color: "var(--text-tertiary)",
        marginTop: 2
      }
    }, sub));
  }

  // ---- Choose ---------------------------------------------------------------

  function ChooseOption({
    icon,
    title,
    desc,
    onClick
  }) {
    return e("button", {
      onClick,
      style: {
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        width: "100%",
        textAlign: "left",
        padding: "var(--space-4)",
        borderRadius: "var(--radius-lg)",
        cursor: "pointer",
        border: "1px solid var(--border-default)",
        background: "var(--surface-card)",
        fontFamily: "var(--font-sans)",
        transition: "var(--transition-control)"
      },
      onMouseEnter: ev => {
        ev.currentTarget.style.background = "var(--surface-sunken)";
        ev.currentTarget.style.borderColor = "var(--border-strong)";
      },
      onMouseLeave: ev => {
        ev.currentTarget.style.background = "var(--surface-card)";
        ev.currentTarget.style.borderColor = "var(--border-default)";
      }
    }, e("span", {
      style: {
        display: "flex",
        width: 44,
        height: 44,
        borderRadius: "var(--radius-md)",
        background: "var(--brand-subtle)",
        color: "var(--brand)",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0
      }
    }, e(Lucide, {
      n: icon,
      size: 22
    })), e("span", {
      style: {
        flex: 1
      }
    }, e("span", {
      style: {
        display: "block",
        fontWeight: "var(--fw-semibold)",
        fontSize: "var(--fs-body)",
        color: "var(--text-primary)"
      }
    }, title), e("span", {
      style: {
        display: "block",
        fontSize: "var(--fs-sm)",
        color: "var(--text-tertiary)",
        marginTop: 2
      }
    }, desc)), e(Lucide, {
      n: "chevron-right",
      size: 18,
      color: "var(--icon-muted)"
    }));
  }

  // ---- Upload + remove background -------------------------------------------

  function UploadStep({
    onBack,
    onDone
  }) {
    const fileRef = useRef(null);
    const [status, setStatus] = useState("idle"); // idle | processing | ready | error
    const [result, setResult] = useState(null);
    const {
      Button
    } = window.PDFViewerDesignSystem_a39cce;
    function handleFile(file) {
      if (!file) return;
      setStatus("processing");
      setResult(null);
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const dataUrl = trimToDataURL(removeBackgroundToCanvas(img));
          setResult(dataUrl);
          setStatus("ready");
        } catch (err) {
          setStatus("error");
        }
        URL.revokeObjectURL(url);
      };
      img.onerror = () => {
        setStatus("error");
        URL.revokeObjectURL(url);
      };
      img.src = url;
    }
    const checker = "repeating-conic-gradient(var(--gray-200) 0% 25%, var(--gray-50) 0% 50%) 50% / 18px 18px";
    return e("div", null, e(Title, {
      sub: "Quitamos el fondo automáticamente para superponerla en el PDF."
    }, "Subir foto de la firma"), e("input", {
      ref: fileRef,
      type: "file",
      accept: "image/*",
      style: {
        display: "none"
      },
      onChange: ev => handleFile(ev.target.files[0])
    }), e("div", {
      style: {
        height: 190,
        borderRadius: "var(--radius-lg)",
        border: "1px dashed var(--border-strong)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: status === "ready" ? checker : "var(--surface-sunken)",
        marginBottom: "var(--space-4)"
      }
    }, status === "idle" && e("div", {
      style: {
        textAlign: "center",
        color: "var(--text-tertiary)",
        padding: "0 var(--space-6)"
      }
    }, e(Lucide, {
      n: "image-up",
      size: 28,
      color: "var(--icon-muted)",
      style: {
        marginBottom: 8
      }
    }), e("div", {
      style: {
        fontSize: "var(--fs-sm)"
      }
    }, "Elige una foto de tu firma sobre papel blanco")), status === "processing" && e("div", {
      style: {
        textAlign: "center",
        color: "var(--text-secondary)"
      }
    }, e("div", {
      style: {
        width: 26,
        height: 26,
        border: "3px solid var(--border-default)",
        borderTopColor: "var(--brand)",
        borderRadius: "50%",
        margin: "0 auto 10px",
        animation: "pv-spin 0.8s linear infinite"
      }
    }), e("div", {
      style: {
        fontSize: "var(--fs-sm)"
      }
    }, "Quitando el fondo…")), status === "ready" && e("img", {
      src: result,
      alt: "Firma",
      style: {
        maxWidth: "82%",
        maxHeight: "82%",
        objectFit: "contain"
      }
    }), status === "error" && e("div", {
      style: {
        textAlign: "center",
        color: "var(--danger)",
        fontSize: "var(--fs-sm)"
      }
    }, "No se pudo procesar la imagen.")), status === "ready" && e("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        justifyContent: "center",
        marginBottom: "var(--space-4)",
        color: "var(--success)",
        fontSize: "var(--fs-sm)",
        fontWeight: "var(--fw-medium)"
      }
    }, e(Lucide, {
      n: "check-circle-2",
      size: 16
    }), "Fondo eliminado"), e("div", {
      style: {
        display: "flex",
        gap: "var(--space-3)"
      }
    }, status === "ready" ? [e(Button, {
      key: "re",
      variant: "secondary",
      fullWidth: true,
      onClick: () => fileRef.current.click()
    }, "Elegir otra"), e(Button, {
      key: "use",
      variant: "primary",
      fullWidth: true,
      onClick: () => onDone(result)
    }, "Usar firma")] : [e(Button, {
      key: "bk",
      variant: "ghost",
      onClick: onBack
    }, "Atrás"), e(Button, {
      key: "pick",
      variant: "primary",
      fullWidth: true,
      leadingIcon: e(Lucide, {
        n: "upload",
        size: 16
      }),
      onClick: () => fileRef.current.click()
    }, "Elegir foto")]));
  }

  // ---- Draw -----------------------------------------------------------------

  function DrawStep({
    onBack,
    onDone
  }) {
    const canvasRef = useRef(null);
    const drawing = useRef(false);
    const last = useRef(null);
    const [hasInk, setHasInk] = useState(false);
    const {
      Button
    } = window.PDFViewerDesignSystem_a39cce;
    useEffect(() => {
      const canvas = canvasRef.current;
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#14181A";
      const pos = ev => {
        const r = canvas.getBoundingClientRect();
        const t = ev.touches ? ev.touches[0] : ev;
        return {
          x: t.clientX - r.left,
          y: t.clientY - r.top
        };
      };
      const start = ev => {
        ev.preventDefault();
        drawing.current = true;
        last.current = pos(ev);
      };
      const move = ev => {
        if (!drawing.current) return;
        ev.preventDefault();
        const p = pos(ev);
        ctx.beginPath();
        ctx.moveTo(last.current.x, last.current.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        last.current = p;
        if (!hasInk) setHasInk(true);
      };
      const end = () => {
        drawing.current = false;
      };
      canvas.addEventListener("pointerdown", start);
      canvas.addEventListener("pointermove", move);
      window.addEventListener("pointerup", end);
      return () => {
        canvas.removeEventListener("pointerdown", start);
        canvas.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", end);
      };
    }, []); // eslint-disable-line

    function clear() {
      const c = canvasRef.current;
      c.getContext("2d").clearRect(0, 0, c.width, c.height);
      setHasInk(false);
    }
    function done() {
      onDone(trimToDataURL(canvasRef.current, 12));
    }
    return e("div", null, e(Title, {
      sub: "Dibuja tu firma con el dedo. La superponemos transparente."
    }, "Dibujar firma"), e("div", {
      style: {
        position: "relative",
        height: 190,
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--border-default)",
        background: "#fff",
        overflow: "hidden",
        marginBottom: "var(--space-4)"
      }
    }, e("canvas", {
      ref: canvasRef,
      style: {
        width: "100%",
        height: "100%",
        touchAction: "none",
        display: "block",
        cursor: "crosshair"
      }
    }), e("div", {
      style: {
        position: "absolute",
        left: 18,
        right: 18,
        bottom: 22,
        borderBottom: "1.5px solid var(--gray-300)",
        pointerEvents: "none"
      }
    }), !hasInk && e("div", {
      style: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 30,
        textAlign: "center",
        color: "var(--gray-400)",
        fontSize: "var(--fs-sm)",
        pointerEvents: "none"
      }
    }, "Firma aquí")), e("div", {
      style: {
        display: "flex",
        gap: "var(--space-3)"
      }
    }, e(Button, {
      variant: "ghost",
      onClick: onBack
    }, "Atrás"), e(Button, {
      variant: "secondary",
      leadingIcon: e(Lucide, {
        n: "eraser",
        size: 16
      }),
      onClick: clear,
      disabled: !hasInk
    }, "Limpiar"), e(Button, {
      variant: "primary",
      fullWidth: true,
      onClick: done,
      disabled: !hasInk
    }, "Listo")));
  }

  // ---- Modal shell ----------------------------------------------------------

  function CaptureModal({
    onClose,
    onDone
  }) {
    const [mode, setMode] = useState("choose");
    const [recents, setRecents] = useState(getRecents());
    function useSignature(url) {
      setRecents(addRecent(url));
      onDone(url);
    }
    function delRecent(url) {
      setRecents(removeRecent(url));
    }
    return e("div", {
      style: sheetWrap,
      onClick: ev => {
        if (ev.target === ev.currentTarget) onClose();
      }
    }, e("div", {
      style: sheet,
      className: "pv-anim-sheet"
    }, e(Handle), mode === "choose" && e("div", null, e(Title, {
      sub: "Elige una firma guardada o añade una nueva."
    }, "Firmar documento"), recents.length > 0 && e(RecentsRow, {
      items: recents,
      onUse: useSignature,
      onDelete: delRecent
    }), e("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-3)"
      }
    }, e(ChooseOption, {
      icon: "image-up",
      title: "Subir foto de la firma",
      desc: "Le quitamos el fondo automáticamente",
      onClick: () => setMode("upload")
    }), e(ChooseOption, {
      icon: "pen-tool",
      title: "Dibujar firma",
      desc: "Dibújala sobre fondo blanco",
      onClick: () => setMode("draw")
    }))), mode === "upload" && e(UploadStep, {
      onBack: () => setMode("choose"),
      onDone: useSignature
    }), mode === "draw" && e(DrawStep, {
      onBack: () => setMode("choose"),
      onDone: useSignature
    })));
  }
  window.SignFlow = {
    CaptureModal,
    removeBackgroundToCanvas,
    trimToDataURL
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/reader/SignFlow.jsx", error: String((e && e.message) || e) }); }

// ui_kits/reader/shared.jsx
try { (() => {
// Shared bits for the PDFViewer reader UI kit.
// Exposes a fake document "page" and sample data on window.
(function () {
  const Lucide = ({
    n,
    size = 20,
    color,
    style
  }) => React.createElement("i", {
    "data-lucide": n,
    style: {
      width: size,
      height: size,
      color,
      ...style
    }
  });

  // A realistic-looking rendered PDF page (text memo). Pure presentation.
  function DocPage({
    scale = 1,
    highlight = false
  }) {
    const line = (w, faded) => ({
      height: 7 * scale,
      width: w,
      borderRadius: 2,
      background: faded ? "var(--gray-200)" : "var(--gray-300)"
    });
    return React.createElement("div", {
      style: {
        background: "#fff",
        width: 300 * scale,
        padding: 28 * scale,
        boxShadow: "var(--page-shadow)",
        borderRadius: 2,
        display: "flex",
        flexDirection: "column",
        gap: 10 * scale
      }
    }, React.createElement("div", {
      style: {
        ...line("55%", false),
        height: 16 * scale,
        background: "var(--gray-700)"
      }
    }), React.createElement("div", {
      style: {
        ...line("38%", true),
        height: 9 * scale,
        marginBottom: 8 * scale
      }
    }), ...["92%", "98%", "85%", "95%"].map((w, i) => React.createElement("div", {
      key: "a" + i,
      style: line(w, false)
    })), React.createElement("div", {
      style: {
        ...line(highlight ? "70%" : "60%", false),
        background: highlight ? "var(--hl-yellow)" : "var(--gray-300)",
        height: 7 * scale
      }
    }), ...["97%", "78%"].map((w, i) => React.createElement("div", {
      key: "b" + i,
      style: line(w, false)
    })), React.createElement("div", {
      style: {
        height: 12 * scale
      }
    }), ...["90%", "96%", "88%", "50%"].map((w, i) => React.createElement("div", {
      key: "c" + i,
      style: line(w, false)
    })));
  }
  const DOCS = [{
    id: 1,
    title: "Q3 Financial Report",
    pages: 348,
    size: "2.4 MB",
    when: "2m ago",
    sync: "synced",
    notes: 12,
    starred: true
  }, {
    id: 2,
    title: "Lease Agreement — Final",
    pages: 14,
    size: "880 KB",
    when: "Yesterday",
    sync: "synced",
    notes: 3,
    starred: false
  }, {
    id: 3,
    title: "Onboarding Handbook 2026",
    pages: 52,
    size: "5.1 MB",
    when: "Mar 4",
    sync: "offline",
    notes: 0,
    starred: true
  }, {
    id: 4,
    title: "Travel Itinerary",
    pages: 6,
    size: "320 KB",
    when: "Mar 1",
    sync: "synced",
    notes: 1,
    starred: false
  }];
  window.ReaderKit = {
    Lucide,
    DocPage,
    DOCS
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/reader/shared.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Switch = __ds_scope.Switch;

})();
