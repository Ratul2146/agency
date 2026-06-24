import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Projects from './pages/Projects'
import About from './pages/About'
import Contact from './pages/Contact'
import './App.css'

function App() {
  // This state tracks which page we're on
  const [currentPage, setCurrentPage] = useState('home')

  // Function to change pages
  const navigateTo = (page) => {
    setCurrentPage(page)
  }

  // Show different page based on currentPage state
  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home navigateTo={navigateTo} />
      case 'projects':
        return <Projects />
      case 'about':
        return <About />
      case 'contact':
        return <Contact />
      default:
        return <Home navigateTo={navigateTo} />
    }
  }

  return (
    <div className="app">
      <Navbar currentPage={currentPage} navigateTo={navigateTo} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}

export default App