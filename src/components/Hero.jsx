import React, { useState, useEffect } from 'react'

const Hero = ({ onGetStarted }) => {
  const [displayText, setDisplayText] = useState('Welcome to Vent')
  const [currentIndex, setCurrentIndex] = useState(0)

  const texts = [
    'Welcome to Vent',
    'Your Safe Space',
    'Find Your Peace',
    'Share Your Journey',
    'Welcome to Vent'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    let currentText = ''
    let i = 0
    const typingInterval = setInterval(() => {
      if (i <= texts[currentIndex].length) {
        currentText = texts[currentIndex].slice(0, i)
        setDisplayText(currentText)
        i++
      } else {
        clearInterval(typingInterval)
      }
    }, 100)

    return () => clearInterval(typingInterval)
  }, [currentIndex])

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          {displayText}
          <span className="cursor">|</span>
        </h1>
        <p className="hero-subtitle">
          A sanctuary for your thoughts. Share your journey, find your peace, and connect with souls who understand. 
          Your safe space for emotional healing and genuine support.
        </p>
        <button className="cta-button" onClick={onGetStarted}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{marginRight: '0.5rem'}}>
            <path d="M12 4V20M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Begin Your Healing Journey
        </button>
      </div>
      
      {/* Animated background elements */}
      <div className="hero-particles">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero