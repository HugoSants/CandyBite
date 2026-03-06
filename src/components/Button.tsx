import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md'

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition focus-ring disabled:opacity-60 disabled:pointer-events-none'

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-white shadow-soft-sm hover:brightness-95 active:brightness-90',
  secondary:
    'bg-secondary text-white shadow-soft-sm hover:brightness-95 active:brightness-90',
  ghost:
    'bg-transparent text-text hover:bg-black/5 dark:hover:bg-white/10',
  danger:
    'bg-red-500 text-white shadow-soft-sm hover:bg-red-600 active:bg-red-700',
}

const sizes: Record<Size, string> = {
  sm: 'px-3 py-2 text-xs',
  md: 'px-4 py-2 text-sm',
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  leftIcon?: ReactNode
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  leftIcon,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={props.type ?? 'button'}
      {...props}
      className={[base, variants[variant], sizes[size], className]
        .filter(Boolean)
        .join(' ')}
    >
      {leftIcon ? <span aria-hidden="true">{leftIcon}</span> : null}
      {children}
    </button>
  )
}
