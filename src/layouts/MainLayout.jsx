import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/common/Navbar'
import Footer from '../components/common/Footer'
import CustomCursor from '../components/common/CustomCursor'
import Preloader from '../components/common/Preloader'
import ScrollProgress from '../components/common/ScrollProgress'
import BackToTop from '../components/common/BackToTop'
import WhatsAppButton from '../components/common/WhatsAppButton'

export default function MainLayout() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <CustomCursor />
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      <ScrollProgress />
      <div className="app-shell">
        <Navbar />
        <Outlet />
        <Footer />
      </div>
      <BackToTop />
      <WhatsAppButton />
    </>
  )
}
