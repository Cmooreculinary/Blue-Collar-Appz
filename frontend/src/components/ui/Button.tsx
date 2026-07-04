import { type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'ghost' | 'outline'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  isLoading?: boolean
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  size?: Size
  to: string
  external?: boolean
}

const base =
  'inline-flex items-center justify-center font-display tracking-widest uppercase transition-all rounded select-none focus-visible:outline-orange'

const variants: Record<Variant, string> = {
  primary: 'bg-orange text-obsidian hover:bg-orange/90 active:scale-[0.98]',
  ghost: 'border border-s3 text-cream hover:border-orange hover:text-orange active:scale-[0.98]',
  outline: 'border border-orange text-orange hover:bg-orange hover:text-obsidian active:scale-[0.98]',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-base',
  lg: 'h-13 px-8 text-lg',
}

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading,
  disabled,
  children,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        (disabled || isLoading) ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          Loading…
        </span>
      ) : (
        children
      )}
    </button>
  )
}

export function LinkButton({
  variant = 'primary',
  size = 'md',
  to,
  external,
  children,
  className = '',
  ...props
}: LinkButtonProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (external) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={cls} {...props}>
        {children}
      </a>
    )
  }

  return (
    <Link to={to} className={cls}>
      {children}
    </Link>
  )
}
