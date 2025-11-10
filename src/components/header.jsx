import React, { useState, useEffect } from 'react'

const Header = ({ backgroundImage }) => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const headerStyle = {
    backgroundImage: backgroundImage 
      ? `linear-gradient(135deg, 
          rgba(79, 70, 229, 0.95) 0%, 
          rgba(99, 102, 241, 0.90) 50%, 
          rgba(129, 140, 248, 0.85) 100%),
         url(${backgroundImage})`
      : `linear-gradient(135deg, 
          rgba(79, 70, 229, 0.98) 0%, 
          rgba(99, 102, 241, 0.95) 50%, 
          rgba(129, 140, 248, 0.92) 100%)`
  }

  return (
    <header 
      className={`header ${isScrolled ? 'scrolled' : ''}`}
      style={headerStyle}
    >
      <nav className="nav">
        <a href="#home" className="nav-brand">
          <div className="logo-wrapper">
            <svg className="logo-svg" width="40" height="40" viewBox="0 0 32 32" fill="none">
              <path d="M16 2C8.268 2 2 8.268 2 16C2 23.732 8.268 30 16 30C23.732 30 30 23.732 30 16C30 8.268 23.732 2 16 2Z" fill="url(#headerGradient)"/>
              <path d="M12 12H20M12 16H20M12 20H16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="headerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4f46e5"/>
                  <stop offset="50%" stopColor="#6366f1"/>
                  <stop offset="100%" stopColor="#818cf8"/>
                </linearGradient>
              </defs>
            </svg>
            <span className="brand-text">Vent</span>
          </div>
        </a>
        
        <div className="nav-links">
          <a href="#home" className="nav-link">Home</a>
          <a href="#emotions" className="nav-link">Emotions</a>
          <a href="#feed" className="nav-link">Community</a>
          <a href="#support" className="nav-link">Support</a>
        </div>
      </nav>
    </header>
  )
}

export default Header