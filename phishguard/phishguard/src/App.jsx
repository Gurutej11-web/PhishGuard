import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ParticleBackground from './components/layout/ParticleBackground'
import HomePage from './pages/HomePage'
import ReportPage from './pages/ReportPage'
import EducationPage from './pages/EducationPage'
import AboutPage from './pages/AboutPage'

export default function App() {
  const [scanResult, setScanResult] = useState(null)

  return (
    <BrowserRouter>
      <div className="min-h-screen relative">
        <ParticleBackground />
        <div className="relative z-10">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage setScanResult={setScanResult} />} />
            <Route path="/report" element={<ReportPage result={scanResult} />} />
            <Route path="/learn" element={<EducationPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  )
}
