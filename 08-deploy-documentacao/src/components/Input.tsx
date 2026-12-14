import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'error'
}

export default function Input({
  variant = 'default',
  className = '',
  ...props
}: InputProps) {
  const baseStyles =
    'w-full bg-transparent border px-4 py-3.5 font-body text-[15px] text-fg placeholder:text-fg-secondary outline-none transition-colors duration-200'

  const variants = {
    default: 'border-border focus:border-accent',
    error: 'border-red-500 focus:border-red-600',
  }

  return (
    <input
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
