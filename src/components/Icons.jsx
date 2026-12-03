const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function IconArrow({ size = 19, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="M4 12h16M14 6l6 6-6 6" {...line} />
    </svg>
  )
}

export function IconBag({ size = 20, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="M5 8h14l-1.2 12H6.2L5 8Z" {...line} />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" {...line} />
    </svg>
  )
}

export function IconPlus({ size = 17, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="M12 5v14M5 12h14" {...line} />
    </svg>
  )
}

export function IconMinus({ size = 16, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="M5 12h14" {...line} />
    </svg>
  )
}

export function IconClose({ size = 22, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="M6 6l12 12M18 6 6 18" {...line} />
    </svg>
  )
}

export function IconMenu({ size = 24, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="M4 7h16M4 12h16M4 17h10" {...line} />
    </svg>
  )
}

export function IconSearch({ size = 18, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <circle cx="11" cy="11" r="6.5" {...line} />
      <path d="m16 16 4.5 4.5" {...line} />
    </svg>
  )
}

export function IconCheck({ size = 18, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="m4 12.5 5 5L20 6.5" {...line} />
    </svg>
  )
}

export function IconStar({ size = 15, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path
        d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

export function IconCube({ size = 24, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" {...line} />
      <path d="m4.5 7.8 7.5 4.3 7.5-4.3M12 12v9" {...line} />
    </svg>
  )
}

export function IconRuler({ size = 24, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="m3.5 15.5 12-12 5 5-12 12-5-5Z" {...line} />
      <path d="m7 12 2 2M10 9l2 2M13 6l2 2" {...line} />
    </svg>
  )
}

export function IconShield({ size = 24, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="M12 3 4.5 6v6c0 5 3.2 7.8 7.5 9 4.3-1.2 7.5-4 7.5-9V6L12 3Z" {...line} />
      <path d="m8.5 12 2.3 2.3 4.7-5" {...line} />
    </svg>
  )
}

export function IconInstall({ size = 24, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="M3 8.5 12 4l9 4.5V17H3V8.5Z" {...line} />
      <path d="M3 17v3h18v-3M8 17v-5h8v5" {...line} />
    </svg>
  )
}

export function IconLeafBoard({ size = 24, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <rect x="3.5" y="4" width="17" height="16" rx="2" {...line} />
      <path d="M3.5 9h17M9 9v11" {...line} />
    </svg>
  )
}

export function IconPhone({ size = 19, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path
        d="M5 3.5h3l1.6 4-2 1.5a12 12 0 0 0 5.4 5.4l1.5-2 4 1.6v3a2.5 2.5 0 0 1-2.7 2.5A16.6 16.6 0 0 1 2.5 6.2 2.5 2.5 0 0 1 5 3.5Z"
        {...line}
      />
    </svg>
  )
}

export function IconMail({ size = 19, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" {...line} />
      <path d="m3.5 7 8.5 6 8.5-6" {...line} />
    </svg>
  )
}

export function IconPin({ size = 19, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" {...line} />
      <circle cx="12" cy="10" r="2.6" {...line} />
    </svg>
  )
}

export function IconClock({ size = 19, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" {...line} />
      <path d="M12 7v5l3.2 2" {...line} />
    </svg>
  )
}

export function IconInstagram({ size = 19, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" {...line} />
      <circle cx="12" cy="12" r="4" {...line} />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  )
}

export function IconFacebook({ size = 19, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path
        d="M14.5 8.5V6.8c0-.9.3-1.3 1.3-1.3H17V2.5h-2.4c-2.6 0-3.6 1.5-3.6 3.8v2.2H8.5V12H11v9h3.5v-9h2.6l.4-3.5h-3Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function IconWhatsApp({ size = 22, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path
        d="M12 3.2a8.8 8.8 0 0 0-7.5 13.4L3.2 21l4.6-1.2A8.8 8.8 0 1 0 12 3.2Z"
        {...line}
      />
      <path
        d="M9 8.2c.2-.5.4-.5.6-.5h.5c.2 0 .4 0 .6.5l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.2-.2.3 0 .6.5.8 1.2 1.5 2.1 1.9.3.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .6-.4 1.4-1 1.7-.6.3-1.3.4-2.2.1-1.7-.5-3.2-1.7-4.2-3.2-.6-.9-.9-1.7-.9-2.4 0-.7.3-1.3.6-1.9Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

export function IconSparkle({ size = 17, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="M12 3c.6 4.8 2.2 6.4 7 7-4.8.6-6.4 2.2-7 7-.6-4.8-2.2-6.4-7-7 4.8-.6 6.4-2.2 7-7Z" {...line} />
    </svg>
  )
}

export function IconTrash({ size = 16, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="M4 7h16M9 7V4.5h6V7m-8 0 1 13h8l1-13" {...line} />
    </svg>
  )
}

export function IconTruck({ size = 22, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path d="M3 6h11v11H3V6ZM14 10h4l3 3.5V17h-7v-7Z" {...line} />
      <circle cx="7" cy="18.5" r="1.5" {...line} />
      <circle cx="17.5" cy="18.5" r="1.5" {...line} />
    </svg>
  )
}
