import { forwardRef, InputHTMLAttributes, ReactNode, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff } from 'lucide-react'
import clsx from 'clsx'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string | null
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  hint?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, leftIcon, rightIcon, hint, className, type, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false)
    const isPassword = type === 'password'
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-text-primary font-body">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            type={inputType}
            className={clsx(
              'w-full h-10 bg-white/5 border rounded-xl px-3 text-sm font-body',
              'text-text-primary placeholder:text-text-muted',
              'outline-none transition-all duration-200',
              'focus:border-primary/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-primary/20',
              error
                ? 'border-danger/50 focus:border-danger/70 focus:ring-danger/20'
                : 'border-white/[0.08]',
              leftIcon && 'pl-9',
              (rightIcon || isPassword) && 'pr-10',
              className
            )}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          )}
          {rightIcon && !isPassword && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
              {rightIcon}
            </div>
          )}
        </div>
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -4, height: 0 }}
              className="text-xs text-danger font-body"
            >
              {error}
            </motion.p>
          )}
          {hint && !error && (
            <p className="text-xs text-text-muted font-body">{hint}</p>
          )}
        </AnimatePresence>
      </div>
    )
  }
)

Input.displayName = 'Input'

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  { label?: string; error?: string | null; hint?: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ label, error, hint, className, ...props }, ref) => {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-text-primary font-body">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        className={clsx(
          'w-full bg-white/5 border rounded-xl px-3 py-2.5 text-sm font-body',
          'text-text-primary placeholder:text-text-muted resize-none',
          'outline-none transition-all duration-200',
          'focus:border-primary/50 focus:bg-white/[0.07] focus:ring-1 focus:ring-primary/20',
          error
            ? 'border-danger/50 focus:border-danger/70 focus:ring-danger/20'
            : 'border-white/[0.08]',
          className
        )}
        {...props}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            className="text-xs text-danger font-body"
          >
            {error}
          </motion.p>
        )}
        {hint && !error && (
          <p className="text-xs text-text-muted font-body">{hint}</p>
        )}
      </AnimatePresence>
    </div>
  )
})

Textarea.displayName = 'Textarea'

export default Input
