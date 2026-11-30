import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import { CANDIDATE_FORM_URL } from './config/links'
import Home from './pages/Home'
import Services from './pages/Services'
import Contact from './pages/Contact'
import JobOpenings from './pages/JobOpenings'
import LandingEmployers from './pages/LandingEmployers'
import LandingTechSurge from './pages/LandingTechSurge'

function CandidateRedirect() {
  useEffect(() => {
    window.location.replace(CANDIDATE_FORM_URL)
  }, [])

  return (
    <section style={{ padding: '140px 1rem 90px', textAlign: 'center', minHeight: '60vh' }}>
      <h1 style={{ color: 'var(--azure-800)', marginBottom: '0.75rem' }}>
        Redirecting to Candidate Application Form...
      </h1>
      <p style={{ color: 'var(--muted-text)', marginBottom: '1.5rem' }}>
        If you are not redirected automatically, click the button below.
      </p>
      <a href={CANDIDATE_FORM_URL} className="btn btn-primary">
        Open Candidate Google Form
      </a>
    </section>
  )
}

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

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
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
      <main>
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/services"   element={<Services />} />
          <Route path="/jobs"       element={<JobOpenings />} />
          <Route path="/contact"    element={<Contact />} />
          <Route path="/hire"       element={<LandingEmployers />} />
          <Route path="/candidates" element={<CandidateRedirect />} />
          <Route path="/tech-surge" element={<LandingTechSurge />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </BrowserRouter>
  )
}
