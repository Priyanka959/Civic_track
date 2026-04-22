import { forwardRef, ReactNode, ButtonHTMLAttributes } from 'react'
import { motion } from 'framer-motion'
import clsx from 'clsx'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'outline'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
  children: ReactNode
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-primary text-white hover:bg-blue-500 hover:shadow-glow-blue disabled:bg-primary/50',
  secondary:
    'bg-secondary text-white hover:bg-purple-500 hover:shadow-glow-purple disabled:bg-secondary/50',
  ghost:
    'bg-white/5 text-text-primary hover:bg-white/10 border border-white/[0.08] disabled:opacity-50',
  danger:
    'bg-danger text-white hover:bg-red-500 hover:shadow-glow-red disabled:bg-danger/50',
  success:
    'bg-success text-white hover:bg-emerald-500 hover:shadow-glow-green disabled:bg-success/50',
  outline:
    'bg-transparent text-primary border border-primary hover:bg-primary/10 disabled:opacity-50',
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-8 px-3 text-sm rounded-lg gap-1.5',
  md: 'h-10 px-4 text-sm rounded-xl gap-2',
  lg: 'h-12 px-6 text-base rounded-xl gap-2.5',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      children,
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading

    return (
      <motion.button
        ref={ref}
        whileHover={!isDisabled ? { scale: 1.02 } : {}}
        whileTap={!isDisabled ? { scale: 0.97 } : {}}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        disabled={isDisabled}
        className={clsx(
          'relative inline-flex items-center justify-center font-medium font-body',
          'transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
          'select-none cursor-pointer disabled:cursor-not-allowed overflow-hidden',
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
          loading && 'cursor-wait',
          className
        )}
        {...(props as Record<string, unknown>)}
      >
        {loading && (
          <span className="absolute inset-0 shimmer-bg" />
        )}
        {leftIcon && !loading && (
          <span className="shrink-0">{leftIcon}</span>
        )}
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Loading…
          </span>
        ) : (
          children
        )}
        {rightIcon && !loading && (
          <span className="shrink-0">{rightIcon}</span>
        )}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'
export default Button
