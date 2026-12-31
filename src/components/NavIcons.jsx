const iconProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function AboutIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 19.2c.8-3.2 3.3-5 6.5-5s5.7 1.8 6.5 5" />
    </svg>
  )
}

export function SkillsIcon() {
  return (
    <svg {...iconProps}>
      <path d="M8.5 8 5 12l3.5 4" />
      <path d="M15.5 8 19 12l-3.5 4" />
      <path d="M13.2 6.5 10.8 17.5" />
    </svg>
  )
}

export function ProjectsIcon() {
  return (
    <svg {...iconProps}>
      <rect x="4" y="5" width="7" height="7" rx="1.4" />
      <rect x="13" y="5" width="7" height="7" rx="1.4" />
      <rect x="4" y="14" width="7" height="7" rx="1.4" />
      <rect x="13" y="14" width="7" height="7" rx="1.4" />
    </svg>
  )
}

export function ContactIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <path d="m5 8 7 5 7-5" />
    </svg>
  )
}

export function DownloadIcon() {
  return (
    <svg {...iconProps} width="18" height="18">
      <path d="M12 4.5v10" />
      <path d="m8 11.5 4 4 4-4" />
      <path d="M5 19.5h14" />
    </svg>
  )
}

export function CvDownloadIcon() {
  return (
    <svg {...iconProps} width="24" height="24" strokeWidth="2">
      <path d="M12 3.5v10" />
      <path d="m7.8 10.2 4.2 4.2 4.2-4.2" />
      <path d="M5 17.2v1.6A1.7 1.7 0 0 0 6.7 20.5h10.6A1.7 1.7 0 0 0 19 18.8v-1.6" />
    </svg>
  )
}

export function MoonIcon() {
  return (
    <svg {...iconProps} width="18" height="18">
      <path d="M16.5 13.2A6.2 6.2 0 0 1 10.8 5 6.4 6.4 0 1 0 19 14.2a6.1 6.1 0 0 1-2.5-1Z" />
    </svg>
  )
}

export function SunIcon() {
  return (
    <svg {...iconProps} width="18" height="18">
      <circle cx="12" cy="12" r="3.4" />
      <path d="M12 3.4v1.8M12 18.8v1.8M4.6 12H2.8M21.2 12h-1.8M6.1 6.1l1.3 1.3M16.6 16.6l1.3 1.3M17.9 6.1l-1.3 1.3M7.4 16.6l-1.3 1.3" />
    </svg>
  )
}

export function ChatIcon() {
  return (
    <svg {...iconProps} width="22" height="22">
      <path d="M5 6.5h14v9.2a1.8 1.8 0 0 1-1.8 1.8H10l-4.2 2.6V17.5H6.8A1.8 1.8 0 0 1 5 15.7V6.5Z" />
      <path d="M8.2 10.2h7.6M8.2 13.2h5.2" />
    </svg>
  )
}
