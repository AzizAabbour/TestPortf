import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, ChevronDown } from 'lucide-react'
import { siteConfig, intro } from '../data/siteConfig'
import { staggerContainer, word, fadeUp } from '../animations/variants'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './Hero.css'

const Hero3D = lazy(() => import('../components/three/Hero3D'))

const heroTitle = 'AZIZ AABBOUR'

export default function Hero() {
  const reduced = useReducedMotion()

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="accueil">
      {!reduced && (
        <Suspense fallback={<div className="hero-static-bg" aria-hidden="true" />}>
          <Hero3D />
        </Suspense>
      )}
      {reduced && <div className="hero-static-bg" aria-hidden="true" />}

      <div className="container hero-inner">
        {/* Availability */}
        <motion.div
          className="hero-availability"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <span className={`availability-dot ${siteConfig.available ? 'online' : ''}`} />
          <span>
            {siteConfig.available ? siteConfig.availabilityLabel : 'Indisponible actuellement'}
          </span>
        </motion.div>

        {/* Name — big typographic element */}
        <motion.h1
          className="hero-name"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          aria-label={heroTitle}
        >
          {heroTitle.split('').map((char, i) => (
            <motion.span key={i} variants={word} className="hero-char">
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Role line */}
        <motion.div
          className="hero-roles"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
        >
          {siteConfig.roles.map((role, i) => (
            <span key={role} className="hero-role">
              {role}
              {i < siteConfig.roles.length - 1 && <span className="role-sep">/</span>}
            </span>
          ))}
        </motion.div>

        {/* Presentation */}
        <motion.p
          className="hero-presentation"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.9 }}
        >
          {intro.presentation}
        </motion.p>

        {/* CTA */}
        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          <button className="btn btn-primary" onClick={() => scrollTo('#projets')}>
            Découvrir mes projets <ArrowRight size={18} />
          </button>
          <button className="btn btn-ghost" onClick={() => scrollTo('#contact')}>
            <Mail size={16} /> Me contacter
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
        >
          <span className="hero-scroll-label">Scroll</span>
          <div className="hero-scroll-line">
            <span className="hero-scroll-dot" />
          </div>
          <ChevronDown size={16} className="hero-scroll-arrow" />
        </motion.div>
      </div>

      {/* Side meta */}
      <div className="hero-side hero-side-left">
        <span className="hero-side-label">Localisation</span>
        <span className="hero-side-value">{siteConfig.location}</span>
      </div>
      <div className="hero-side hero-side-right">
        <span className="hero-side-label">Langues</span>
        <span className="hero-side-value">{siteConfig.languages.join(' · ')}</span>
      </div>
    </section>
  )
}
