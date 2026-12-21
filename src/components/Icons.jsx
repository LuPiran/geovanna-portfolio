export function ArrowIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function HeartIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20s-7-4.4-7-9.2C5 8.1 7.1 6 9.6 6c1.4 0 2.5.6 3.1 1.6C13.3 6.6 14.4 6 15.8 6 18.3 6 20.4 8.1 20.4 10.8 20.4 15.6 12 20 12 20Z" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  )
}

export function HomeIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  )
}

export function HandsIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 13V7.8A1.8 1.8 0 0 1 9.8 6 1.8 1.8 0 0 1 11.6 7.8V12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M11.6 12V6.8A1.8 1.8 0 0 1 13.4 5 1.8 1.8 0 0 1 15.2 6.8V12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M15.2 12.2V8.8A1.8 1.8 0 0 1 17 7a1.8 1.8 0 0 1 1.8 1.8V14c0 3.3-2.4 6-6.2 6H11c-2.8 0-5-2.2-5-5v-2.2A1.8 1.8 0 0 1 7.8 11 1.8 1.8 0 0 1 9.6 12.8V14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function ChatIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6A2.5 2.5 0 0 1 16.5 15H11l-4 4v-4H7.5A2.5 2.5 0 0 1 5 12.5v-6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  )
}

export function MenuIcon({ className = 'h-6 w-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function CloseIcon({ className = 'h-6 w-6' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function ServiceIcon({ name, className }) {
  if (name === 'home') return <HomeIcon className={className} />
  if (name === 'heart') return <HeartIcon className={className} />
  if (name === 'hands') return <HandsIcon className={className} />
  return <ChatIcon className={className} />
}
