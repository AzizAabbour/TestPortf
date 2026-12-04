import { motion } from 'framer-motion'
import { fadeUp } from '../../animations/variants'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  className = '',
  as = 'div',
}) {
  const reduced = useReducedMotion()
  const MotionTag = motion[as] || motion.div

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial={reduced ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  )
}
