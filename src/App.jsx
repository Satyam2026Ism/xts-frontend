import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home             from './pages/Home'
import Services         from './pages/Services'
import Contact          from './pages/Contact'
import JobOpenings      from './pages/JobOpenings'
import LandingEmployers from './pages/LandingEmployers'
import LandingCandidates from './pages/LandingCandidates'
import LandingTechSurge from './pages/LandingTechSurge'

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/services"   element={<Services />} />
          <Route path="/jobs"       element={<JobOpenings />} />
          <Route path="/contact"    element={<Contact />} />
          <Route path="/hire"       element={<LandingEmployers />} />
          <Route path="/candidates" element={<LandingCandidates />} />
          <Route path="/tech-surge" element={<LandingTechSurge />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
