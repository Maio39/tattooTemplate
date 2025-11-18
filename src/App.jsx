import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Services from './pages/Services'
import Calendar from './pages/Calendar'
import Contact from './pages/Contact'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-tattoo-dark">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/servizi" element={<Services />} />
          <Route path="/calendario" element={<Calendar />} />
          <Route path="/contatti" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

