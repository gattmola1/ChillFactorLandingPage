import { useState } from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import BookingForm from './components/BookingForm'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <BookingForm />
      <Footer />
    </div>
  )
}

export default App
