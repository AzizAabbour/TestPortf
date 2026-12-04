import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './Preloader.css'

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) {
      setDone(true)
      onComplete?.()
      return
    }
    let current = 0
    const interval = setInterval(() => {
      current += Math.random() * 14 + 4
      if (current >= 100) {
        current = 100
        clearInterval(interval)
        setProgress(100)
        setTimeout(() => {
          setDone(true)
          onComplete?.()
        }, 500)
      } else {
        setProgress(current)
      }
    }, 90)
    return () => clearInterval(interval)
  }, [reduced, onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-label="Chargement"
        >
          <div className="preloader-inner">
            <div className="preloader-name">
              <span className="preloader-initial">AA</span>
              <span className="preloader-label">Aziz Aabbour</span>
            </div>
            <div className="preloader-bar">
              <div
                className="preloader-bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="preloader-meta">
              <span className="preloader-percent">{Math.round(progress)}%</span>
              <span className="preloader-status">Chargement…</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
