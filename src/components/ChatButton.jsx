import React, { useState } from 'react'

const ChatButton = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button 
        className="floating-chat-btn"
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
          color: 'white',
          border: 'none',
          padding: '1rem 1.5rem',
          borderRadius: '50px',
          fontWeight: '500',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          boxShadow: '0 4px 20px rgba(139, 92, 246, 0.4)',
          zIndex: '1000'
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M20 2H4C2.9 2 2.01 2.9 2.01 4L2 22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.17L4 17.17V4H20V16Z" fill="currentColor"/>
          <path d="M7 9H17V11H7V9ZM7 12H15V14H7V12Z" fill="currentColor"/>
        </svg>
        Talk to Us
      </button>

      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '100px',
          right: '30px',
          width: '350px',
          height: '500px',
          background: 'white',
          borderRadius: '15px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
          zIndex: '1001',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
            color: 'white',
            padding: '1rem',
            borderRadius: '15px 15px 0 0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <h3 style={{margin: 0}}>Mental Health Support</h3>
            <button 
              onClick={() => setIsOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '1.5rem',
                cursor: 'pointer'
              }}
            >
              ×
            </button>
          </div>
          <div style={{
            flex: 1,
            padding: '1rem',
            overflowY: 'auto'
          }}>
            <div style={{
              background: '#f3f4f6',
              padding: '1rem',
              borderRadius: '12px',
              marginBottom: '1rem'
            }}>
              <strong>Support Specialist:</strong> Hello, I'm here to listen and provide support. What's on your mind today?
            </div>
            <div style={{
              background: '#fef3c7',
              padding: '1rem',
              borderRadius: '12px',
              border: '1px solid #f59e0b'
            }}>
              <h4 style={{margin: '0 0 0.5rem 0', color: '#92400e'}}>Immediate Help Resources:</h4>
              <p style={{margin: '0.25rem 0', fontSize: '0.9rem', color: '#92400e'}}>• National Suicide Prevention Lifeline: 1-800-273-8255</p>
              <p style={{margin: '0.25rem 0', fontSize: '0.9rem', color: '#92400e'}}>• Crisis Text Line: Text HOME to 741741</p>
              <p style={{margin: '0.25rem 0', fontSize: '0.9rem', color: '#92400e'}}>• Emergency: 911</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ChatButton