import React, { useState } from 'react'
import './Navbar.css'

function Navbar({ currentPage, navigateTo }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', page: 'home' },
    { name: 'Projects', page: 'projects' },
    { name: 'About', page: 'about' },
    { name: 'Contact', page: 'contact' }
  ]

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-brand">
          {/* FULL LOGO WITH TEXT */}
          <img 
            src="/logo.png" 
            alt="Marketic Logo" 
            className="nav-logo"
          />
          
          <span className="brand-name">Marketic</span>
        
        </div>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <a 
              key={link.page}
              href="#" 
              className={`nav-link ${currentPage === link.page ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                navigateTo(link.page)
                setIsMenuOpen(false)
              }}
            >
              {link.name}
            </a>
          ))}
        </div>

        <button 
          className="hamburger" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar