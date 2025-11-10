import React, { useState } from 'react'

const EmotionsSection = ({ onEmotionSelect }) => {
  const [hoveredEmotion, setHoveredEmotion] = useState(null)

  const emotions = [
    {
      emoji: '😊',
      name: 'Happy',
      desc: 'Feeling joyful, content, and appreciating life moments',
      type: 'happy',
      color: '#f59e0b'
    },
    {
      emoji: '😔',
      name: 'Sad',
      desc: 'Moments of sorrow, reflection, and emotional release',
      type: 'sad',
      color: '#6366f1'
    },
    {
      emoji: '😫',
      name: 'Stressed',
      desc: 'Feeling overwhelmed by pressures and responsibilities',
      type: 'stressed',
      color: '#ef4444'
    },
    {
      emoji: '🥳',
      name: 'Proud',
      desc: 'Celebrating achievements and personal growth',
      type: 'proud',
      color: '#10b981'
    },
    {
      emoji: '😠',
      name: 'Angry',
      desc: 'Processing frustration and setting boundaries',
      type: 'angry',
      color: '#f97316'
    },
    {
      emoji: '😰',
      name: 'Anxious',
      desc: 'Navigating uncertainty with courage and hope',
      type: 'anxious',
      color: '#8b5cf6'
    }
  ]

  return (
    <section id="emotions" className="emotions-section">
      <h2 className="section-title">How Are You Feeling Today?</h2>
      <p className="section-subtitle">
        Your emotions are valid and important. Choose how you're feeling and share your experience 
        with our supportive community. Every feeling deserves to be heard.
      </p>
      
      <div className="emotions-grid">
        {emotions.map((emotion, index) => (
          <div 
            key={index}
            className="emotion-card"
            onMouseEnter={() => setHoveredEmotion(index)}
            onMouseLeave={() => setHoveredEmotion(null)}
            onClick={() => onEmotionSelect(emotion.type)}
            style={{
              transform: hoveredEmotion === index ? 'translateY(-12px) scale(1.02)' : 'translateY(0) scale(1)',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          >
            <span 
              className="emotion-emoji"
              style={{
                transform: hoveredEmotion === index ? 'scale(1.2) rotate(5deg)' : 'scale(1) rotate(0deg)'
              }}
            >
              {emotion.emoji}
            </span>
            <h3 className="emotion-name">{emotion.name}</h3>
            <p className="emotion-desc">{emotion.desc}</p>
            
            {/* Hover effect overlay */}
            {hoveredEmotion === index && (
              <div 
                className="emotion-hover-effect"
                style={{
                  background: `linear-gradient(135deg, ${emotion.color}20, ${emotion.color}10)`
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Emotional support message */}
      <div style={{
        textAlign: 'center',
        marginTop: '4rem',
        padding: '2rem',
        background: 'linear-gradient(135deg, var(--primary-50), var(--primary-100))',
        borderRadius: '20px',
        maxWidth: '600px',
        marginLeft: 'auto',
        marginRight: 'auto'
      }}>
        <h3 style={{
          color: 'var(--primary-700)',
          marginBottom: '1rem',
          fontSize: '1.5rem'
        }}>
          Remember: All Feelings Are Temporary
        </h3>
        <p style={{
          color: 'var(--gray-600)',
          lineHeight: '1.6'
        }}>
          Whether you're celebrating joy or navigating challenges, every emotion is part of your journey. 
          Sharing helps lighten the load and connect with others who understand.
        </p>
      </div>
    </section>
  )
}

export default EmotionsSection