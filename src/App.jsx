import React from 'react'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import Packages from './components/Packages'
import Features from './components/Features'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Hero />
      <Gallery />
      <Packages />
      <Features />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  )
}

export default App

