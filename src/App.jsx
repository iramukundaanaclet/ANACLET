import { Suspense, lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'

// Heavier pages are loaded only when the learner opens them.
const Learn = lazy(() => import('./pages/Learn.jsx'))
const ModuleDetail = lazy(() => import('./pages/ModuleDetail.jsx'))
const WiringLab = lazy(() => import('./pages/WiringLab.jsx'))
const DiagnosticsLab = lazy(() => import('./pages/DiagnosticsLab.jsx'))
const WiringDiagrams = lazy(() => import('./pages/WiringDiagrams.jsx'))
const Quiz = lazy(() => import('./pages/Quiz.jsx'))
const Progress = lazy(() => import('./pages/Progress.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function PageLoader() {
  return (
    <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-24 text-sm text-slate-400">
      Loading…
    </div>
  )
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-navy-950">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/learn/:moduleId" element={<ModuleDetail />} />
            <Route path="/wiring-lab" element={<WiringLab />} />
            <Route path="/diagnostics" element={<DiagnosticsLab />} />
            <Route path="/diagrams" element={<WiringDiagrams />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
