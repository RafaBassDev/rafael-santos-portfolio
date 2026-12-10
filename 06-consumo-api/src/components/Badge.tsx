import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'accent' | 'dark'
}

export default function Badge({
  children,
  variant = 'default',
}: BadgeProps) {
  const baseStyles =
    'font-mono text-[11px] tracking-[0.06em] uppercase border px-[10px] py-[5px] transition-colors duration-300'

  const variants = {
    default: 'border-border text-fg-secondary',
    accent: 'border-accent text-accent',
    dark: 'border-[color:var(--portfolio-inverse-border)] text-[color:var(--portfolio-inverse-accent)]',
  }

  return (
    <span className={`${baseStyles} ${variants[variant]}`}>
      {children}
    </span>
  )
}
