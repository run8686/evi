/* @ds-bundle: {"format":4,"namespace":"EVIDesignSystem_1b05d7","components":[{"name":"Accordion","sourcePath":"components/content/Accordion.jsx"},{"name":"Card","sourcePath":"components/content/Card.jsx"},{"name":"Tabs","sourcePath":"components/content/Tabs.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"}],"sourceHashes":{"components/content/Accordion.jsx":"c48fc47ca8f2","components/content/Card.jsx":"2a86b0b80775","components/content/Tabs.jsx":"aa92f29f25cc","components/core/Badge.jsx":"50460951e251","components/core/Button.jsx":"b9540d97154f","components/core/IconButton.jsx":"1b290cbabe95","components/core/Tag.jsx":"ffa91a5b7b0c","components/feedback/Dialog.jsx":"5230d6e295d9","components/feedback/Toast.jsx":"cd1a7a19cb03","components/feedback/Tooltip.jsx":"c0719f7d4dba","components/forms/Checkbox.jsx":"73a03ef4fa8f","components/forms/Input.jsx":"43f9396f41a5","components/forms/Select.jsx":"19e935399271","components/forms/Switch.jsx":"1778d0c80bfb"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.EVIDesignSystem_1b05d7 = window.EVIDesignSystem_1b05d7 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/Accordion.jsx
try { (() => {
/** Single expand/collapse row used by Accordion. */
function AccordionItem({
  item,
  isOpen,
  onToggle
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: '1px solid var(--color-border)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onToggle,
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '16px',
      padding: 'var(--space-5) 0',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      textAlign: 'left',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-lg)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--color-text-primary)'
    }
  }, /*#__PURE__*/React.createElement("span", null, item.q), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 28,
      height: 28,
      borderRadius: '50%',
      background: 'var(--orange-50)',
      color: 'var(--color-brand-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      transform: isOpen ? 'rotate(45deg)' : 'none',
      transition: 'transform var(--duration-base) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14M5 12h14"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: isOpen ? 320 : 0,
      overflow: 'hidden',
      transition: 'max-height var(--duration-calm) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      paddingBottom: 'var(--space-5)',
      fontSize: 'var(--text-base)',
      color: 'var(--color-text-secondary)',
      lineHeight: 'var(--leading-relaxed)'
    }
  }, item.a)));
}

/** FAQ / expandable-list container. One item open at a time by default. */
function Accordion({
  items = []
}) {
  const [openIndex, setOpenIndex] = React.useState(0);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)'
    }
  }, items.map((item, i) => /*#__PURE__*/React.createElement(AccordionItem, {
    key: i,
    item: item,
    isOpen: openIndex === i,
    onToggle: () => setOpenIndex(openIndex === i ? -1 : i)
  })));
}
Object.assign(__ds_scope, { Accordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Accordion.jsx", error: String((e && e.message) || e) }); }

// components/content/Card.jsx
try { (() => {
/** General-purpose content surface — feature cards, FAQ wrapper, testimonial panel. Glassmorphic surface: translucent white, blur, soft border and diffuse shadow. */
function Card({
  icon,
  title,
  children,
  tone = 'default',
  interactive = false
}) {
  const [hover, setHover] = React.useState(false);
  const glass = tone !== 'solid';
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => interactive && setHover(true),
    onMouseLeave: () => interactive && setHover(false),
    style: {
      background: glass ? 'var(--glass-bg)' : tone === 'subtle' ? 'var(--color-bg-subtle)' : 'var(--neutral-0)',
      backdropFilter: glass ? 'blur(var(--glass-blur))' : 'none',
      WebkitBackdropFilter: glass ? 'blur(var(--glass-blur))' : 'none',
      border: glass ? '1px solid var(--glass-border)' : '1px solid transparent',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-8)',
      boxShadow: glass ? 'var(--glass-shadow)' : hover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      transform: hover ? 'translateY(-2px)' : 'none',
      transition: 'box-shadow var(--duration-base) var(--ease-standard), transform var(--duration-base) var(--ease-standard)',
      fontFamily: 'var(--font-body)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, icon ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-md)',
      background: 'var(--orange-50)',
      color: 'var(--color-brand-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, icon) : null, title ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: '-0.01em',
      fontSize: 'var(--text-xl)',
      color: 'var(--color-text-primary)'
    }
  }, title) : null, children ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--color-text-secondary)',
      lineHeight: 'var(--leading-relaxed)'
    }
  }, children) : null);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Card.jsx", error: String((e && e.message) || e) }); }

// components/content/Tabs.jsx
try { (() => {
/** Simple pill-underline tabs — used to split "Für dich" / "Für dein Umfeld" content panels. */
function Tabs({
  tabs = [],
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)',
      borderBottom: '1px solid var(--color-border)'
    }
  }, tabs.map(t => {
    const active = t.value === value;
    return /*#__PURE__*/React.createElement("button", {
      key: t.value,
      onClick: () => onChange && onChange(t.value),
      style: {
        padding: '12px 6px',
        marginBottom: '-1px',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: 'var(--text-base)',
        fontWeight: 'var(--weight-semibold)',
        color: active ? 'var(--color-brand-primary)' : 'var(--color-text-tertiary)',
        borderBottom: active ? '2px solid var(--color-brand-primary)' : '2px solid transparent',
        transition: 'color var(--duration-base) var(--ease-standard)'
      }
    }, t.label);
  })));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
const tones = {
  neutral: {
    bg: 'var(--neutral-100)',
    fg: 'var(--neutral-700)'
  },
  brand: {
    bg: 'var(--orange-50)',
    fg: 'var(--orange-700)'
  },
  pink: {
    bg: 'var(--pink-50)',
    fg: 'var(--pink-700)'
  },
  periwinkle: {
    bg: 'var(--periwinkle-50)',
    fg: 'var(--periwinkle-700)'
  },
  success: {
    bg: 'var(--color-success-bg)',
    fg: 'var(--color-success)'
  }
};

/** Small status/meta label — e.g. "Warteliste offen", "Neu". Never used as a clickable filter (see Tag for that). */
function Badge({
  tone = 'neutral',
  children
}) {
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '4px 12px',
      borderRadius: 'var(--radius-pill)',
      background: t.bg,
      color: t.fg,
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-2xs)',
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase'
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const sizes = {
  sm: {
    padding: '8px 16px',
    fontSize: 'var(--text-sm)',
    gap: '6px'
  },
  md: {
    padding: '12px 22px',
    fontSize: 'var(--text-base)',
    gap: '8px'
  },
  lg: {
    padding: '16px 30px',
    fontSize: 'var(--text-lg)',
    gap: '10px'
  }
};
const base = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'var(--font-body)',
  fontWeight: 'var(--weight-semibold)',
  borderRadius: 'var(--radius-pill)',
  border: '1px solid transparent',
  cursor: 'pointer',
  transition: 'transform var(--duration-fast) var(--ease-standard), background var(--duration-base) var(--ease-standard), box-shadow var(--duration-base) var(--ease-standard), color var(--duration-base) var(--ease-standard)',
  whiteSpace: 'nowrap'
};
function variantStyle(variant, disabled) {
  if (disabled) {
    return {
      background: 'var(--neutral-100)',
      color: 'var(--neutral-400)',
      borderColor: 'var(--neutral-100)',
      cursor: 'not-allowed'
    };
  }
  switch (variant) {
    case 'secondary':
      return {
        background: 'var(--neutral-0)',
        color: 'var(--color-brand-primary)',
        borderColor: 'var(--color-border-strong)'
      };
    case 'ghost':
      return {
        background: 'transparent',
        color: 'var(--color-brand-primary)',
        borderColor: 'transparent'
      };
    case 'gradient':
      return {
        background: 'var(--gradient-brand)',
        color: 'var(--neutral-0)',
        borderColor: 'transparent',
        boxShadow: 'var(--shadow-glow-brand)'
      };
    case 'danger':
      return {
        background: 'var(--color-danger)',
        color: 'var(--neutral-0)',
        borderColor: 'transparent'
      };
    default:
      return {
        background: 'var(--color-brand-primary)',
        color: 'var(--neutral-0)',
        borderColor: 'transparent'
      };
  }
}

/** Primary call-to-action button. See Button.d.ts for the full prop contract. */
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  iconStart,
  iconEnd,
  children,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const vs = variantStyle(variant, disabled);
  let hoverStyle = {};
  if (hover && !disabled) {
    if (variant === 'secondary') hoverStyle = {
      background: 'var(--orange-50)'
    };else if (variant === 'ghost') hoverStyle = {
      background: 'var(--orange-50)'
    };else if (variant === 'danger') hoverStyle = {
      background: 'var(--danger-700)'
    };else if (variant === 'gradient') hoverStyle = {
      filter: 'brightness(1.05)'
    };else hoverStyle = {
      background: 'var(--color-link-hover)'
    };
  }
  const pressStyle = active && !disabled ? {
    transform: 'scale(0.98)'
  } : hover && !disabled ? {
    transform: 'scale(1.03)'
  } : {};
  return /*#__PURE__*/React.createElement("button", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    onClick: disabled ? undefined : onClick,
    disabled: disabled,
    style: {
      ...base,
      ...sizes[size],
      ...vs,
      ...hoverStyle,
      ...pressStyle,
      ...style
    }
  }, rest), iconStart ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      width: '1em',
      height: '1em'
    }
  }, iconStart) : null, children, iconEnd ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      width: '1em',
      height: '1em'
    }
  }, iconEnd) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
const sizeMap = {
  sm: 32,
  md: 40,
  lg: 48
};

/** Icon-only tap target (nav icons, close buttons, FAQ toggles). Always circular with a visible focus ring. */
function IconButton({
  icon,
  size = 'md',
  variant = 'ghost',
  label,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const px = sizeMap[size];
  const bg = variant === 'solid' ? 'var(--color-brand-primary)' : hover ? 'var(--orange-50)' : 'transparent';
  const color = variant === 'solid' ? 'var(--neutral-0)' : 'var(--color-text-primary)';
  return /*#__PURE__*/React.createElement("button", {
    "aria-label": label,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: px,
      height: px,
      borderRadius: '50%',
      border: 'none',
      background: bg,
      color,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'background var(--duration-base) var(--ease-standard)',
      flexShrink: 0,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '46%',
      height: '46%',
      display: 'flex'
    }
  }, icon));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
/** Selectable/removable chip — used for interests, filters, or the relative-vs-self toggle. */
function Tag({
  children,
  selected = false,
  onClick,
  onRemove
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '8px 16px',
      borderRadius: 'var(--radius-pill)',
      border: `1px solid ${selected ? 'var(--color-brand-primary)' : 'var(--color-border)'}`,
      background: selected ? 'var(--orange-50)' : hover ? 'var(--neutral-50)' : 'var(--neutral-0)',
      color: selected ? 'var(--orange-700)' : 'var(--color-text-secondary)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--weight-medium)',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'all var(--duration-base) var(--ease-standard)'
    }
  }, children, onRemove ? /*#__PURE__*/React.createElement("span", {
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    style: {
      opacity: 0.6,
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18M6 6l12 12"
  }))) : null);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
/** Centered modal — used for the Early Access confirmation and any focused confirmation step. */
function Dialog({
  open,
  onClose,
  title,
  children
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(23,17,36,0.45)',
      backdropFilter: 'blur(2px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 50
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      background: 'var(--neutral-0)',
      borderRadius: 'var(--radius-xl)',
      padding: 'var(--space-10)',
      maxWidth: 420,
      width: '90%',
      boxShadow: 'var(--shadow-lg)',
      fontFamily: 'var(--font-body)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, title ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-2xl)',
      color: 'var(--color-text-primary)'
    }
  }, title) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-base)',
      color: 'var(--color-text-secondary)',
      lineHeight: 'var(--leading-relaxed)'
    }
  }, children)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const tones = {
  success: {
    bg: 'var(--color-success-bg)',
    fg: 'var(--color-success)'
  },
  info: {
    bg: 'var(--periwinkle-50)',
    fg: 'var(--periwinkle-700)'
  },
  danger: {
    bg: 'var(--color-danger-bg)',
    fg: 'var(--color-danger)'
  }
};

/** Small transient confirmation, e.g. "Du bist auf der Warteliste." Appears bottom-center, fades + drifts up. */
function Toast({
  tone = 'success',
  children,
  visible = true
}) {
  const t = tones[tone] || tones.success;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      padding: '14px 20px',
      borderRadius: 'var(--radius-pill)',
      background: t.bg,
      color: t.fg,
      boxShadow: 'var(--shadow-md)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--weight-medium)',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(8px)',
      transition: 'opacity var(--duration-calm) var(--ease-out), transform var(--duration-calm) var(--ease-out)'
    }
  }, children);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
/** Hover label for icon buttons and info glyphs — used to explain EVI's limits inline without cluttering copy. */
function Tooltip({
  label,
  children
}) {
  const [show, setShow] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-flex'
    },
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false)
  }, children, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: 'calc(100% + 8px)',
      left: '50%',
      transform: `translateX(-50%) translateY(${show ? '0' : '4px'})`,
      background: 'var(--neutral-900)',
      color: 'var(--neutral-0)',
      padding: '6px 12px',
      borderRadius: 'var(--radius-sm)',
      fontSize: 'var(--text-2xs)',
      whiteSpace: 'nowrap',
      fontFamily: 'var(--font-body)',
      opacity: show ? 1 : 0,
      pointerEvents: 'none',
      transition: 'opacity var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard)'
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
/** Rounded checkbox for consent/opt-in lines (e.g. privacy acknowledgement on the waitlist form). */
function Checkbox({
  label,
  checked,
  onChange
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'flex-start',
      gap: '10px',
      cursor: 'pointer',
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      borderRadius: '6px',
      flexShrink: 0,
      marginTop: '1px',
      border: `1.5px solid ${checked ? 'var(--color-brand-primary)' : 'var(--color-border-strong)'}`,
      background: checked ? 'var(--color-brand-primary)' : 'var(--neutral-0)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all var(--duration-fast) var(--ease-standard)'
    }
  }, checked ? /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "white",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  })) : null), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    style: {
      display: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--color-text-secondary)',
      lineHeight: 'var(--leading-snug)'
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
/** Text/email input with label, optional hint/error, and calm focus ring — the waitlist form's primary field. */
function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  hint,
  size = 'md'
}) {
  const [focused, setFocused] = React.useState(false);
  const pad = size === 'lg' ? '16px 20px' : '12px 16px';
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      fontFamily: 'var(--font-body)',
      width: '100%'
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--color-text-primary)'
    }
  }, label) : null, /*#__PURE__*/React.createElement("input", {
    type: type,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      padding: pad,
      borderRadius: 'var(--radius-md)',
      fontSize: 'var(--text-base)',
      border: `1.5px solid ${error ? 'var(--color-danger)' : focused ? 'var(--color-brand-primary)' : 'var(--color-border)'}`,
      outline: 'none',
      boxShadow: focused ? 'var(--shadow-focus)' : 'none',
      transition: 'box-shadow var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard)',
      background: 'var(--neutral-0)',
      color: 'var(--color-text-primary)'
    }
  }), error ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-2xs)',
      color: 'var(--color-danger)'
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-2xs)',
      color: 'var(--color-text-tertiary)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
/** Minimal native-backed select for short lists (e.g. "Ich bin..." role picker). */
function Select({
  label,
  value,
  onChange,
  options = []
}) {
  const [focused, setFocused] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      fontFamily: 'var(--font-body)',
      width: '100%'
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--color-text-primary)'
    }
  }, label) : null, /*#__PURE__*/React.createElement("select", {
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      padding: '12px 16px',
      borderRadius: 'var(--radius-md)',
      fontSize: 'var(--text-base)',
      border: `1.5px solid ${focused ? 'var(--color-brand-primary)' : 'var(--color-border)'}`,
      outline: 'none',
      boxShadow: focused ? 'var(--shadow-focus)' : 'none',
      background: 'var(--neutral-0)',
      color: 'var(--color-text-primary)',
      appearance: 'none'
    }
  }, options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
/** On/off toggle — used sparingly (e.g. notification preferences in a later account area). */
function Switch({
  checked,
  onChange,
  label
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      cursor: 'pointer',
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => onChange && onChange(!checked),
    style: {
      width: 44,
      height: 26,
      borderRadius: 'var(--radius-pill)',
      padding: '3px',
      boxSizing: 'border-box',
      background: checked ? 'var(--color-brand-primary)' : 'var(--neutral-300)',
      transition: 'background var(--duration-base) var(--ease-standard)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: checked ? 'flex-end' : 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: 'var(--neutral-0)',
      boxShadow: 'var(--shadow-xs)',
      transition: 'all var(--duration-base) var(--ease-standard)'
    }
  })), label ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--color-text-secondary)'
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

})();
