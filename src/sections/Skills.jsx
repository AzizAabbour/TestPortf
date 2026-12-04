import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { skillCategories } from '../data/skills'
import Reveal from '../components/ui/Reveal'
import { staggerContainer } from '../animations/variants'
import './Skills.css'

const getIcon = (name) => Icons[name] || Icons.Circle

export default function Skills() {
  return (
    <section className="section skills" id="competences">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="section-label">02 — Compétences</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2>
              Un <span className="accent">stack technique</span> complet, du design au déploiement.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p>
              Des compétences transverse qui me permettent de concevoir et développer des produits digitaux de bout en bout.
            </p>
          </Reveal>
        </div>

        <motion.div
          className="skills-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {skillCategories.map((cat) => {
            const Icon = getIcon(cat.icon)
            return (
              <motion.div
                key={cat.id}
                className="skill-card"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                <div className="skill-card-head">
                  <div className="skill-icon">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <h3>{cat.title}</h3>
                </div>
                <p className="skill-desc">{cat.description}</p>
                <div className="skill-tags">
                  {cat.items.map((item) => (
                    <span key={item} className="tag">{item}</span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
