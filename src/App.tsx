import './App.css'
import Navbar from './components/Navbar'
import About from './sections/About'

function App() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      <main>
        <About />
      </main>
    </div>
  )
}

export default App
