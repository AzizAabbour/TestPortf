import { motion } from 'framer-motion'
import { about, timeline } from '../data/about'
import { intro } from '../data/siteConfig'
import Reveal from '../components/ui/Reveal'
import { staggerContainer } from '../animations/variants'
import './About.css'

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="section-label">01 — À propos</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2>
              Un créateur digital au carrefour du <span className="accent">code</span> et du <span className="accent">design</span>.
            </h2>
          </Reveal>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <Reveal>
              <p className="about-lead">{about.intro}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>{about.description}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>{about.approach}</p>
            </Reveal>
            <Reveal delay={0.3}>
              <p>{about.objectives}</p>
            </Reveal>

            <Reveal delay={0.35}>
              <div className="about-pillars">
                {intro.pillars.map((pillar) => (
                  <span key={pillar} className="pillar">
                    {pillar}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="about-specialties">
            <Reveal delay={0.2}>
              <h3>Spécialités</h3>
              <ul>
                {about.specialties.map((s, i) => (
                  <li key={s}>
                    <span className="spec-num">0{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Timeline */}
        <div className="timeline-wrap">
          <Reveal delay={0.1}>
            <h3 className="timeline-title">Mon parcours</h3>
          </Reveal>
          <motion.div
            className="timeline"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                className="timeline-item"
                variants={{
                  hidden: { opacity: 0, x: -30 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                <div className="timeline-marker" />
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
