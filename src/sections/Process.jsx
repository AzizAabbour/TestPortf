import { motion } from 'framer-motion'
import { processSteps } from '../data/process'
import Reveal from '../components/ui/Reveal'
import { staggerContainer } from '../animations/variants'
import './Process.css'

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="section-label">05 — Processus</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2>
              Un processus <span className="accent">méthodique</span> pour des résultats exceptionnels.
            </h2>
          </Reveal>
        </div>

        <motion.div
          className="process-list"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {processSteps.map((step) => (
            <motion.div
              key={step.step}
              className="process-item"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              <div className="process-step">{step.step}</div>
              <div className="process-info">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <div className="process-line" aria-hidden="true" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
