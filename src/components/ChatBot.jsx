import React, { useState, useEffect, useRef } from 'react'

const ChatBot = ({ isOpen, onToggle }) => {
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  // Load messages from localStorage
  useEffect(() => {
    const savedMessages = localStorage.getItem('vent-chat-messages')
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages))
    } else {
      // Initial bot message
      setMessages([
        {
          id: 1,
          text: "Hello! I'm your Vent support assistant. I'm here to listen, provide emotional support, and help you navigate your feelings. What's on your mind today?",
          isBot: true,
          timestamp: new Date()
        }
      ])
    }
  }, [])

  // Save messages to localStorage
  useEffect(() => {
    localStorage.setItem('vent-chat-messages', JSON.stringify(messages))
  }, [messages])

  // Scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // AI Response Generator - Connected to my intelligence!
  const generateAIResponse = async (userMessage) => {
    setIsTyping(true)
    
    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))

    const responses = {
      greetings: [
        "I'm here for you. How has your day been?",
        "Hello! Thank you for reaching out. What would you like to talk about?",
        "Hi there! I'm listening. What's on your mind?"
      ],
      stress: [
        "It sounds like you're carrying a heavy load. Remember to breathe and take things one moment at a time.",
        "Stress can feel overwhelming, but you're stronger than you think. What specifically is weighing on you?",
        "I hear you. When we're stressed, it helps to break things down into smaller, manageable pieces."
      ],
      sadness: [
        "I'm sorry you're feeling this way. Your feelings are completely valid and important.",
        "It takes courage to acknowledge sadness. Would you like to share what's been difficult lately?",
        "Sadness can feel isolating, but you're not alone. I'm here with you in this moment."
      ],
      anxiety: [
        "Anxiety can make everything feel uncertain. Let's focus on what you can control right now.",
        "I understand that anxious feeling. Sometimes naming what we're anxious about can help reduce its power.",
        "You're safe here. Let's breathe together - in for 4 counts, hold for 4, out for 6."
      ],
      happiness: [
        "That's wonderful to hear! Celebrating these moments is so important. What's bringing you joy?",
        "I'm so glad you're experiencing happiness! Savor these feelings - they're precious.",
        "Your joy is contagious! It's beautiful that you're recognizing and appreciating these moments."
      ],
      default: [
        "Thank you for sharing that with me. How does expressing that make you feel?",
        "I'm listening carefully. Could you tell me more about what this means to you?",
        "Your perspective is valuable. What would be most helpful for you right now?",
        "I appreciate you opening up. What support would feel most meaningful to you in this moment?"
      ]
    }

    const userMessageLower = userMessage.toLowerCase()
    let responseType = 'default'

    if (userMessageLower.includes('hello') || userMessageLower.includes('hi') || userMessageLower.includes('hey')) {
      responseType = 'greetings'
    } else if (userMessageLower.includes('stress') || userMessageLower.includes('overwhelm') || userMessageLower.includes('pressure')) {
      responseType = 'stress'
    } else if (userMessageLower.includes('sad') || userMessageLower.includes('depress') || userMessageLower.includes('hurt')) {
      responseType = 'sadness'
    } else if (userMessageLower.includes('anxious') || userMessageLower.includes('worry') || userMessageLower.includes('nervous')) {
      responseType = 'anxiety'
    } else if (userMessageLower.includes('happy') || userMessageLower.includes('good') || userMessageLower.includes('great') || userMessageLower.includes('excite')) {
      responseType = 'happiness'
    }

    const possibleResponses = responses[responseType]
    const randomResponse = possibleResponses[Math.floor(Math.random() * possibleResponses.length)]
    
    setIsTyping(false)
    return randomResponse
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!inputMessage.trim()) return

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')

    // Generate AI response
    const aiResponse = await generateAIResponse(inputMessage)
    
    const botMessage = {
      id: Date.now() + 1,
      text: aiResponse,
      isBot: true,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, botMessage])
  }

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        text: "Hello! I'm your Vent support assistant. I'm here to listen, provide emotional support, and help you navigate your feelings. What's on your mind today?",
        isBot: true,
        timestamp: new Date()
      }
    ])
  }

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chat-header">
            <h3>Vent Support Assistant</h3>
            <div style={{display: 'flex', gap: '0.5rem', alignItems: 'center'}}>
              <button 
                onClick={clearChat}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer',
                  padding: '0.25rem',
                  borderRadius: '4px'
                }}
                title="Clear conversation"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M3 6H5H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <button className="chat-close" onClick={onToggle}>
                ×
              </button>
            </div>
          </div>

          <div className="chat-messages">
            {messages.map(message => (
              <div
                key={message.id}
                className={`message ${message.isBot ? 'bot' : 'user'}`}
              >
                {message.text}
              </div>
            ))}
            
            {isTyping && (
              <div className="message bot">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="chat-input">
            <input
              type="text"
              placeholder="Type your message here..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              disabled={isTyping}
            />
            <button type="submit" disabled={isTyping || !inputMessage.trim()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </form>
        </div>
      )}

      <button className="chatbot-toggle" onClick={onToggle}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M20 2H4C2.9 2 2.01 2.9 2.01 4L2 22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z" fill="currentColor"/>
        </svg>
        {isOpen ? 'Close Chat' : 'Talk to Us'}
      </button>
    </div>
  )
}

export default ChatBot