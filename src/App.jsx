import { useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { trackMetaPageView } from './utils/metaPixel'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import ScrollProgress from './components/ScrollProgress'
import Home from './pages/Home'
import Services from './pages/Services'
import Contact from './pages/Contact'
import JobOpenings from './pages/JobOpenings'
import LandingEmployers from './pages/LandingEmployers'
import LandingCandidates from './pages/LandingCandidates'
import LandingTechSurge from './pages/LandingTechSurge'
import PrivacyPolicy from './pages/PrivacyPolicy'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname, hash])
  return null
}

function MetaPixelTracker() {
  const { pathname, search } = useLocation()
  const isFirstLoad = useRef(true)

  useEffect(() => {
    // Initial page load already fires PageView from index.html.
    if (isFirstLoad.current) {
      isFirstLoad.current = false
      return
    }
    trackMetaPageView()
  }, [pathname, search])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <ScrollProgress />
      <ScrollToTop />
      <MetaPixelTracker />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: '10px',
            background: '#013b43',
            color: '#fff',
            fontWeight: 600,
          },
        }}
      />
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/services"   element={<Services />} />
          <Route path="/jobs"       element={<JobOpenings />} />
          <Route path="/contact"    element={<Contact />} />
          <Route path="/hire"       element={<LandingEmployers />} />
          <Route path="/candidates"     element={<LandingCandidates />} />
          <Route path="/tech-surge"     element={<LandingTechSurge />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="*"              element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </BrowserRouter>
  )
}
