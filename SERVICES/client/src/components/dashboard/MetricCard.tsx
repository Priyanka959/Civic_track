import { useEffect, useState, ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'
import clsx from 'clsx'

interface MetricCardProps {
  title: string
  value: number
  icon: ReactNode
  color: 'blue' | 'amber' | 'cyan' | 'green' | 'red' | 'purple'
  trend?: { value: number; direction: 'up' | 'down' }
  suffix?: string
  delay?: number
}

const colorMap = {
  blue: {
    icon: 'bg-primary/20 text-primary',
    glow: 'hover:shadow-glow-blue',
    text: 'text-primary',
    ring: 'ring-primary/20',
  },
  amber: {
    icon: 'bg-warning/20 text-warning',
    glow: 'hover:shadow-glow-amber',
    text: 'text-warning',
    ring: 'ring-warning/20',
  },
  cyan: {
    icon: 'bg-accent/20 text-accent',
    glow: 'hover:shadow-glow-cyan',
    text: 'text-accent',
    ring: 'ring-accent/20',
  },
  green: {
    icon: 'bg-success/20 text-success',
    glow: 'hover:shadow-glow-green',
    text: 'text-success',
    ring: 'ring-success/20',
  },
  red: {
    icon: 'bg-danger/20 text-danger',
    glow: 'hover:shadow-glow-red',
    text: 'text-danger',
    ring: 'ring-danger/20',
  },
  purple: {
    icon: 'bg-secondary/20 text-secondary',
    glow: 'hover:shadow-glow-purple',
    text: 'text-secondary',
    ring: 'ring-secondary/20',
  },
}

const AnimatedNumber = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, { stiffness: 80, damping: 20 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    motionValue.set(value)
    const unsubscribe = spring.on('change', (v) => setDisplay(Math.round(v)))
    return unsubscribe
  }, [value, motionValue, spring])

  return (
    <span className="tabular-nums">
      {display.toLocaleString()}{suffix}
    </span>
  )
}

const MetricCard = ({ title, value, icon, color, trend, suffix = '', delay = 0 }: MetricCardProps) => {
  const c = colorMap[color]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      whileHover={{ y: -3 }}
      className={clsx(
        'glass p-5 rounded-2xl transition-all duration-300 cursor-default',
        c.glow
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <p className="text-sm font-medium text-text-muted font-body">{title}</p>
        <div className={clsx('w-9 h-9 rounded-xl flex items-center justify-center', c.icon)}>
          {icon}
        </div>
      </div>

      <p className={clsx('text-3xl font-bold font-display mb-2', c.text)}>
        <AnimatedNumber value={value} suffix={suffix} />
      </p>

      {trend && (
        <div className="flex items-center gap-1.5">
          {trend.direction === 'up' ? (
            <TrendingUp size={14} className="text-success" />
          ) : (
            <TrendingDown size={14} className="text-danger" />
          )}
          <span
            className={clsx(
              'text-xs font-medium font-body',
              trend.direction === 'up' ? 'text-success' : 'text-danger'
            )}
          >
            {trend.value}% this month
          </span>
        </div>
      )}
    </motion.div>
  )
}

export default MetricCard
