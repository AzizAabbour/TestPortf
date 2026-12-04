import SEO from '../utils/SEO'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Services from '../sections/Services'
import Process from '../sections/Process'
import Contact from '../sections/Contact'

export default function Home() {
  return (
    <>
      <SEO
        title="Aziz Aabbour — Développeur Web & Mobile | UI/UX Designer"
        description="Aziz Aabbour, développeur Web & Mobile, Full Stack Developer, UI/UX Designer et Brand Designer basé au Maroc. Création d'expériences digitales modernes, performantes et intuitives."
        keywords="Aziz Aabbour, Développeur Web et Mobile, Développeur Full Stack Maroc, Développeur React.js, Développeur Laravel, Développeur Mobile Maroc, UI UX Designer Maroc, Brand Designer, Développeur Web Freelance Maroc"
        path="/"
      />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Process />
        <Contact />
      </main>
    </>
  )
}
