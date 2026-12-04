import { MessageCircle } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import './WhatsAppButton.css'

export default function WhatsAppButton() {
  const { enabled, number, message } = siteConfig.whatsapp
  if (!enabled || !number) return null

  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      aria-label="Contacter sur WhatsApp"
    >
      <MessageCircle size={24} />
    </a>
  )
}
