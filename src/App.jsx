import { Routes, Route, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Introduction from './pages/Introduction'
import Techniques from './pages/Techniques'
import Examples from './pages/Examples'
import BestPractices from './pages/BestPractices'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-[#0a0a12] text-[#b0b0c8] flex flex-col">
      {/* Top navigation bar */}
      <Navbar onMenuClick={() => setSidebarOpen(prev => !prev)} />

      <div className="flex flex-1 pt-14">
        {/* Sidebar overlay (mobile) */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/60 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main content */}
        <main className="flex-1 lg:ml-64 min-h-screen flex flex-col">
          <div className="flex-1 page-enter" key={location.pathname}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/introduction" element={<Introduction />} />
              <Route path="/techniques" element={<Techniques />} />
              <Route path="/examples" element={<Examples />} />
              <Route path="/best-practices" element={<BestPractices />} />
            </Routes>
          </div>
          <Footer />
        </main>
      </div>
    </div>
  )
}
