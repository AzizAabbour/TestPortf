// ============================================
// Site Configuration — Centralize editable content
// ============================================

export const siteConfig = {
  name: 'Aziz Aabbour',
  shortName: 'Aziz',
  initials: 'AA',
  profession: 'Développeur Web & Mobile',
  roles: [
    'Full Stack Developer',
    'Mobile Developer',
    'UI/UX Designer',
  ],
  location: 'Maroc',
  languages: ['Français', 'Arabe', 'Anglais'],
  email: 'contact@azizaabbour.com',
  phone: '',
  available: true,
  availabilityLabel: 'Disponible pour de nouveaux projets',
  // Domain — update with your custom domain
  domain: 'https://azizaabbour.com',
  // Social — leave empty string to hide a link
  social: {
    github: 'https://github.com/',
    linkedin: 'https://www.linkedin.com/',
    twitter: '',
    dribbble: '',
    instagram: '',
  },
  // WhatsApp — set number (without +) to show the floating button
  whatsapp: {
    enabled: true,
    number: '', // e.g. '212600000000'
    message: 'Bonjour Aziz, je souhaiterais discuter d\'un projet.',
  },
  // Resume / CV — place file in /public and update path
  resumeUrl: '/cv-aziz-aabbour.pdf',
  // EmailJS configuration — fill in your IDs
  emailjs: {
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID',
    publicKey: 'YOUR_PUBLIC_KEY',
  },
}

export const intro = {
  headline: 'Créateur d\'expériences digitales',
  presentation:
    'Je suis Aziz Aabbour, développeur Web & Mobile et designer digital passionné par la création d\'expériences numériques modernes, performantes et intuitives. Je combine développement technique, créativité et réflexion stratégique pour transformer des idées en produits digitaux de qualité.',
  pillars: ['Design', 'Technologie', 'Innovation'],
}
