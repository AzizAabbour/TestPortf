import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/services'
import Reveal from '../components/ui/Reveal'
import { staggerContainer } from '../animations/variants'
import './Services.css'

const getIcon = (name) => Icons[name] || Icons.Circle

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="section-label">04 — Services</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2>
              Des services conçus pour <span className="accent">faire grandir</span> vos idées.
            </h2>
          </Reveal>
        </div>

        <motion.div
          className="services-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {services.map((service, i) => {
            const Icon = getIcon(service.icon)
            return (
              <motion.div
                key={service.id}
                className="service-card"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                <div className="service-num">0{i + 1}</div>
                <div className="service-icon">
                  <Icon size={26} strokeWidth={1.5} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <div className="service-arrow">
                  <ArrowUpRight size={20} />
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
