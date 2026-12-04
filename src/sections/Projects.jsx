import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import Reveal from '../components/ui/Reveal'
import { GithubIcon } from '../components/ui/SocialIcons'
import { staggerContainer } from '../animations/variants'
import './Projects.css'

export default function Projects() {
  return (
    <section className="section projects" id="projets">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="section-label">03 — Projets</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2>
              Des réalisations qui allient <span className="accent">design</span> & <span className="accent">performance</span>.
            </h2>
          </Reveal>
        </div>

        <motion.div
          className="projects-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              className={`project-card ${project.featured ? 'featured' : ''}`}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              <div
                className="project-visual"
                style={{
                  background: `linear-gradient(135deg, ${project.gradient[0]}, ${project.gradient[1]})`,
                }}
              >
                <div className="project-visual-overlay" />
                <div className="project-visual-content">
                  <span className="project-num">0{i + 1}</span>
                  <span className="project-mockup">{project.title}</span>
                </div>
                <div className="project-visual-grid" aria-hidden="true" />
              </div>

              <div className="project-body">
                <div className="project-cat">{project.category}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                      Voir le projet <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="project-link disabled" aria-disabled="true">
                      Lien à venir
                    </span>
                  )}
                  {project.sourceUrl ? (
                    <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="project-link ghost">
                      <GithubIcon size={15} /> Code source
                    </a>
                  ) : (
                    <span className="project-link ghost disabled" aria-disabled="true">
                      <GithubIcon size={15} /> Code privé
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
