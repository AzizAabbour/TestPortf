import { ArrowUpRight, Mail } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { socialIconMap } from '../ui/SocialIcons'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  const socialEntries = Object.entries(siteConfig.social).filter(
    ([, url]) => url && url.length > 0
  )

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-cta">
          <p className="footer-cta-label">
            Vous avez une idée ?
          </p>
          <h2 className="footer-cta-title">
            Transformons-la en quelque chose d'<span className="accent">exceptionnel</span>.
          </h2>
          <a href={`mailto:${siteConfig.email}`} className="footer-email">
            {siteConfig.email} <ArrowUpRight size={20} />
          </a>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <div className="navbar-logo-mark">{siteConfig.initials}</div>
            <p className="footer-tag">{siteConfig.profession}</p>
            <p className="footer-loc">📍 {siteConfig.location}</p>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><a href="#accueil">Accueil</a></li>
              <li><a href="#about">À propos</a></li>
              <li><a href="#projets">Projets</a></li>
              <li><a href="#services">Services</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Réseaux</h4>
            <ul>
              {socialEntries.map(([key, url]) => {
                const Icon = socialIconMap[key]
                return (
                  <li key={key}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {Icon && <Icon size={16} />}
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </a>
                  </li>
                )
              })}
              {socialEntries.length === 0 && (
                <li><a href={`mailto:${siteConfig.email}`}><Mail size={16} /> Email</a></li>
              )}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} {siteConfig.name}. Tous droits réservés.</p>
          <p className="footer-credit">Conçu & développé avec passion.</p>
        </div>
      </div>
    </footer>
  )
}
