import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './CustomCursor.css'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isHidden, setIsHidden] = useState(true)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    let mouseX = 0,
      mouseY = 0
    let ringX = 0,
      ringY = 0
    let frame

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dot) dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`
      setIsHidden(false)
    }

    const onOver = (e) => {
      const target = e.target
      if (target.closest('a, button, [data-cursor="hover"]')) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    const onLeave = () => setIsHidden(true)
    const onEnter = () => setIsHidden(false)

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      if (ring) ring.style.transform = `translate(${ringX}px, ${ringY}px)`
      frame = requestAnimationFrame(animate)
    }
    animate()

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      cancelAnimationFrame(frame)
    }
  }, [reduced])

  if (reduced) return null
  if (window.matchMedia('(pointer: coarse)').matches) return null

  return (
    <>
      <div
        ref={dotRef}
        className={`cursor-dot ${isHidden ? 'hidden' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`cursor-ring ${isHovering ? 'hovering' : ''} ${isHidden ? 'hidden' : ''}`}
        aria-hidden="true"
      />
    </>
  )
}
