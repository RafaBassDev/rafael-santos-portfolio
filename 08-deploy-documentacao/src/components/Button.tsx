import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {

  const baseStyles =
    'font-mono text-[13px] tracking-[0.08em] uppercase cursor-pointer px-7 py-3.5 border transition-colors duration-200 whitespace-nowrap'

  const variants = {
    primary:
      'border-fg text-fg bg-transparent hover:bg-fg hover:text-bg',

    secondary:
      'border-border text-fg-secondary bg-transparent hover:border-fg hover:text-fg',
  }

  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
