import { motion } from 'framer-motion'
import clsx from 'clsx'
import { ComplaintStatus, Priority, Category } from '@/types'
import { formatStatus, formatPriority, formatCategory } from '@/utils/formatters'

interface BadgeProps {
  type: 'status' | 'priority' | 'category'
  value: ComplaintStatus | Priority | Category
  animated?: boolean
  size?: 'sm' | 'md'
}

const statusConfig: Record<ComplaintStatus, { className: string; dot: string }> = {
  [ComplaintStatus.PENDING]: {
    className: 'bg-warning/15 text-warning border-warning/25',
    dot: 'bg-warning animate-pulse',
  },
  [ComplaintStatus.ASSIGNED]: {
    className: 'bg-primary/15 text-primary border-primary/25',
    dot: 'bg-primary',
  },
  [ComplaintStatus.IN_PROGRESS]: {
    className: 'bg-accent/15 text-accent border-accent/25',
    dot: 'bg-accent animate-spin-slow border-2 border-accent/30 border-t-accent rounded-full',
  },
  [ComplaintStatus.RESOLVED]: {
    className: 'bg-success/15 text-success border-success/25',
    dot: 'bg-success',
  },
  [ComplaintStatus.REJECTED]: {
    className: 'bg-danger/15 text-danger border-danger/25',
    dot: 'bg-danger',
  },
}

const priorityConfig: Record<Priority, { className: string }> = {
  [Priority.CRITICAL]: { className: 'bg-danger/15 text-danger border-danger/25' },
  [Priority.HIGH]: { className: 'bg-orange-500/15 text-orange-400 border-orange-500/25' },
  [Priority.MEDIUM]: { className: 'bg-primary/15 text-primary border-primary/25' },
  [Priority.LOW]: { className: 'bg-text-muted/15 text-text-muted border-text-muted/25' },
}

const categoryConfig: Record<Category, { className: string }> = {
  [Category.ROAD]: { className: 'bg-warning/15 text-warning border-warning/25' },
  [Category.WATER]: { className: 'bg-primary/15 text-primary border-primary/25' },
  [Category.ELECTRICITY]: { className: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/25' },
  [Category.SANITATION]: { className: 'bg-success/15 text-success border-success/25' },
  [Category.NOISE]: { className: 'bg-danger/15 text-danger border-danger/25' },
  [Category.ILLEGAL_CONSTRUCTION]: { className: 'bg-orange-500/15 text-orange-400 border-orange-500/25' },
  [Category.STRAY_ANIMALS]: { className: 'bg-text-muted/15 text-text-muted border-text-muted/25' },
  [Category.PARKS]: { className: 'bg-teal-500/15 text-teal-400 border-teal-500/25' },
  [Category.OTHER]: { className: 'bg-secondary/15 text-secondary border-secondary/25' },
}

const Badge = ({ type, value, animated = true, size = 'sm' }: BadgeProps) => {
  const isStatus = type === 'status'
  const isPriority = type === 'priority'

  const config = isStatus
    ? statusConfig[value as ComplaintStatus] || { className: 'bg-text-muted/15 text-text-muted' }
    : isPriority
    ? priorityConfig[value as Priority] || { className: 'bg-text-muted/15 text-text-muted' }
    : categoryConfig[value as Category] || { className: 'bg-text-muted/15 text-text-muted' }

  const label = isStatus
    ? formatStatus(value as ComplaintStatus) || 'Unknown'
    : isPriority
    ? formatPriority(value as Priority) || 'Low'
    : formatCategory(value as Category) || 'Other'

  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-2.5 py-1'

  return (
    <motion.span
      initial={animated ? { scale: 0.8, opacity: 0 } : undefined}
      animate={animated ? { scale: 1, opacity: 1 } : undefined}
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border font-medium font-body',
        config.className,
        sizeClass
      )}
    >
      {isStatus && (
        <span className={clsx('w-1.5 h-1.5 rounded-full shrink-0', (config as typeof statusConfig[ComplaintStatus]).dot)} />
      )}
      {label}
    </motion.span>
  )
}

export default Badge
