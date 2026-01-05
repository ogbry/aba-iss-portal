import { motion } from 'framer-motion'

function Card({
  children,
  className = '',
  hover = false,
  padding = 'md',
  onClick,
  ...props
}) {
  const baseClasses = 'bg-white rounded-lg shadow-sm border border-slate-200'

  const hoverClasses = hover
    ? 'transition-all duration-200 hover:shadow-md hover:border-slate-300 cursor-pointer'
    : ''

  const paddingClasses = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
    xl: 'p-8',
  }

  const CardComponent = hover ? motion.div : 'div'
  const motionProps = hover
    ? {
        whileHover: { y: -2 },
        transition: { duration: 0.2 },
      }
    : {}

  return (
    <CardComponent
      className={`${baseClasses} ${hoverClasses} ${paddingClasses[padding]} ${className}`}
      onClick={onClick}
      {...motionProps}
      {...props}
    >
      {children}
    </CardComponent>
  )
}

export default Card
