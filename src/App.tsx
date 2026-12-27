import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      <main>
        <section id="home" className="min-h-screen"></section>
      </main>
    </div>
  )
}

export default App
