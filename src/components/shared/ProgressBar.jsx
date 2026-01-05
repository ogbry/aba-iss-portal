import { motion } from 'framer-motion'

function ProgressBar({
  progress,
  max = 100,
  size = 'md',
  variant = 'primary',
  showLabel = false,
  label,
  className = '',
}) {
  const percentage = Math.min(Math.max((progress / max) * 100, 0), 100)

  const sizeClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  }

  const variantClasses = {
    primary: 'bg-primary-500',
    accent: 'bg-accent-500',
    success: 'bg-success-500',
    warning: 'bg-warning-500',
    danger: 'bg-danger-500',
  }

  // Determine color based on percentage if variant is 'auto'
  const getAutoVariant = () => {
    if (percentage >= 80) return 'success'
    if (percentage >= 50) return 'warning'
    return 'danger'
  }

  const activeVariant = variant === 'auto' ? getAutoVariant() : variant

  return (
    <div className={className}>
      {(showLabel || label) && (
        <div className="flex items-center justify-between mb-1">
          {label && <span className="text-sm font-medium text-slate-700">{label}</span>}
          {showLabel && (
            <span className="text-sm font-medium text-slate-600">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div className={`w-full bg-slate-200 rounded-full overflow-hidden ${sizeClasses[size]}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`${sizeClasses[size]} ${variantClasses[activeVariant]} rounded-full`}
        />
      </div>
    </div>
  )
}

export default ProgressBar
