import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Send, CheckCircle2, AlertCircle, Loader2, Mail, MapPin } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import Reveal from '../components/ui/Reveal'
import { GithubIcon, LinkedinIcon } from '../components/ui/SocialIcons'
import './Contact.css'

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const formRef = useRef(null)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [statusMsg, setStatusMsg] = useState('')

  const socials = Object.entries(siteConfig.social).filter(([, u]) => u && u.length > 0)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Veuillez indiquer votre nom.'
    if (!form.email.trim()) e.email = 'Veuillez indiquer votre email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email invalide.'
    if (!form.subject.trim()) e.subject = 'Veuillez indiquer un sujet.'
    if (!form.message.trim()) e.message = 'Veuillez écrire votre message.'
    else if (form.message.trim().length < 10) e.message = 'Message trop court (min. 10 caractères).'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    const { serviceId, templateId, publicKey } = siteConfig.emailjs
    const isConfigured =
      serviceId && templateId && publicKey &&
      !serviceId.includes('YOUR_') &&
      !templateId.includes('YOUR_') &&
      !publicKey.includes('YOUR_')

    if (!isConfigured) {
      // Simulate success when EmailJS isn't configured (demo mode)
      setStatus('loading')
      await new Promise((r) => setTimeout(r, 1000))
      setStatus('success')
      setStatusMsg('Message envoyé (mode démo — configurez EmailJS pour activer l\'envoi réel).')
      setForm(initialForm)
      setTimeout(() => setStatus('idle'), 6000)
      return
    }

    try {
      setStatus('loading')
      await emailjs.sendForm(serviceId, templateId, formRef.current, { publicKey })
      setStatus('success')
      setStatusMsg('Merci ! Votre message a bien été envoyé. Je vous répondrai rapidement.')
      setForm(initialForm)
      setTimeout(() => setStatus('idle'), 6000)
    } catch (err) {
      setStatus('error')
      setStatusMsg('Une erreur est survenue lors de l\'envoi. Veuillez réessayer ou me contacter par email.')
      setTimeout(() => setStatus('idle'), 6000)
    }
  }

  return (
    <section className="section contact" id="contact-section">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <span className="section-label">06 — Contact</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2>
              Parlons de votre <span className="accent">projet</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p>
              Une idée, un besoin, une question ? Remplissez le formulaire ou contactez-moi directement.
            </p>
          </Reveal>
        </div>

        <div className="contact-grid">
          <Reveal>
            <div className="contact-info">
              <div className="contact-info-item">
                <Mail size={20} />
                <div>
                  <span className="contact-info-label">Email</span>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </div>
              </div>
              <div className="contact-info-item">
                <MapPin size={20} />
                <div>
                  <span className="contact-info-label">Localisation</span>
                  <span>{siteConfig.location}</span>
                </div>
              </div>

              {socials.length > 0 && (
                <div className="contact-socials">
                  <span className="contact-info-label">Réseaux</span>
                  <div className="contact-socials-list">
                    {socials.map(([key, url]) => {
                      let Icon = Mail
                      if (key === 'github') Icon = GithubIcon
                      else if (key === 'linkedin') Icon = LinkedinIcon
                      return (
                        <a
                          key={key}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="contact-social-btn"
                          aria-label={key}
                        >
                          <Icon size={18} />
                        </a>
                      )
                    })}
                  </div>
                </div>
              )}

              <blockquote className="contact-quote">
                « Vous avez une idée ? Transformons-la en quelque chose d'exceptionnel. »
              </blockquote>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Nom</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Votre nom"
                    className={errors.name ? 'error' : ''}
                  />
                  {errors.name && <span className="form-error"><AlertCircle size={14} /> {errors.name}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="vous@exemple.com"
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="form-error"><AlertCircle size={14} /> {errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Sujet</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Objet de votre message"
                  className={errors.subject ? 'error' : ''}
                />
                {errors.subject && <span className="form-error"><AlertCircle size={14} /> {errors.subject}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Décrivez votre projet..."
                  className={errors.message ? 'error' : ''}
                />
                {errors.message && <span className="form-error"><AlertCircle size={14} /> {errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
                {status === 'loading' ? (
                  <><Loader2 size={18} className="spin" /> Envoi…</>
                ) : (
                  <><Send size={18} /> Envoyer le message</>
                )}
              </button>

              <motion.div
                className={`form-status ${status}`}
                initial={false}
                animate={{ opacity: status === 'idle' ? 0 : 1, y: status === 'idle' ? -8 : 0 }}
              >
                {status === 'success' && <><CheckCircle2 size={18} /> {statusMsg}</>}
                {status === 'error' && <><AlertCircle size={18} /> {statusMsg}</>}
              </motion.div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
