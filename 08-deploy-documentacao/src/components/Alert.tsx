import type { ReactNode } from 'react'

interface AlertProps {
  children: ReactNode
  variant?: 'success' | 'error' | 'warning'
}

export default function Alert({
  children,
  variant = 'success',
}: AlertProps) {
  const baseStyles =
    'border px-4 py-3 font-body text-sm leading-relaxed'

  const variants = {
    success:
      'bg-green-50 border-green-300 text-green-800',

    error:
      'bg-red-50 border-red-300 text-red-800',

    warning:
      'bg-amber-50 border-amber-300 text-amber-800',
  }

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`${baseStyles} ${variants[variant]}`}
    >
      {children}
    </div>
  )
}
