import type { ReactNode } from 'react'

export type IconName =
  | 'sun'
  | 'whatsapp'
  | 'calendar'
  | 'users'
  | 'wind'
  | 'bath'
  | 'wifi'
  | 'coffee'
  | 'kitchen'
  | 'utensils'
  | 'patio'
  | 'pool'
  | 'grill'
  | 'parking'
  | 'bike'
  | 'arrow'
  | 'menu'
  | 'close'
  | 'pin'
  | 'clock'
  | 'phone'
  | 'instagram'
  | 'quote'

interface IconProps {
  name: IconName
  size?: number
  className?: string
}

const ICON_PATHS: Record<IconName, ReactNode> = {
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
      <path d="M4 17c3-2 6-2 9 0s5 2 7 0" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.3-4.75A8.5 8.5 0 1 1 20.5 11.7Z" />
      <path d="M8.15 7.8c.2-.45.42-.46.7-.47h.58c.18 0 .36.1.44.3l.68 1.63c.08.2.04.42-.1.57l-.62.7a.38.38 0 0 0-.05.43c.52 1 1.34 1.82 2.35 2.34.15.08.33.06.44-.06l.73-.82c.14-.16.37-.2.56-.12l1.65.78c.2.1.31.3.27.52-.18.96-.78 1.7-1.65 1.92-1.32.33-3.64-.65-5.43-2.44-1.8-1.8-2.72-4.17-2.36-5.42.24-.83.9-1.48 1.81-1.86Z" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  wind: <path d="M4 8h10a2 2 0 1 0-2-2M4 12h16M4 16h10a2 2 0 1 1-2 2" />,
  bath: <path d="M3 12h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3ZM5 12V6a2 2 0 0 1 4 0v1M7 19v2M17 19v2" />,
  wifi: <path d="M5 12.55a11 11 0 0 1 14 0M8.5 16a6 6 0 0 1 7 0M12 20h.01M2 9a16 16 0 0 1 20 0" />,
  coffee: <path d="M3 8h13v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8ZM16 10h2a3 3 0 0 1 0 6h-2M6 2v3M10 2v3M14 2v3" />,
  kitchen: <path d="M4 3h16v18H4zM4 10h16M8 6h.01M8 14h.01" />,
  utensils: <path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M16 3v18M16 3c3 2 4 5 4 8h-4" />,
  patio: <path d="M3 12h18M5 12l7-8 7 8M7 12v8M17 12v8M4 20h16" />,
  pool: (
    <path d="M2 17c2 0 2 1.5 4 1.5S8 17 10 17s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5M2 21c2 0 2 1 4 1s2-1 4-1 2 1 4 1 2-1 4-1 2 1 4 1M8 17V5a2 2 0 0 1 4 0M8 10h6M14 17V7a2 2 0 0 1 4 0" />
  ),
  grill: <path d="M5 10h14a7 7 0 0 1-14 0ZM8 17l-2 4M16 17l2 4M8 5c0-1 1-1 1-2M12 5c0-1 1-1 1-2M16 5c0-1 1-1 1-2" />,
  parking: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 17V7h3a3 3 0 0 1 0 6h-3" />
    </>
  ),
  bike: (
    <>
      <circle cx="6" cy="17" r="4" />
      <circle cx="18" cy="17" r="4" />
      <path d="M6 17l4-7 4 7M10 10h5M14 17l3-9h2M8 7h3" />
    </>
  ),
  arrow: <path d="M5 12h14M14 7l5 5-5 5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  pin: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.62a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.28-1.28a2 2 0 0 1 2.11-.45c.84.3 1.72.5 2.62.62A2 2 0 0 1 22 16.92Z" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  quote: <path d="M9 11H4a5 5 0 0 1 5-5v11a3 3 0 0 1-3 3M20 11h-5a5 5 0 0 1 5-5v11a3 3 0 0 1-3 3" />,
}

export function Icon({ name, size = 20, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {ICON_PATHS[name]}
    </svg>
  )
}