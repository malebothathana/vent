import React, { useState, useEffect, useRef } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import EmotionsSection from './components/EmotionsSection'
import Feed from './components/Feed'
import CreatePost from './components/CreatePost'
import ChatBot from './components/ChatBot'
import './App.css'

function App() {
  const [posts, setPosts] = useState([])
  const [showCreatePost, setShowCreatePost] = useState(false)
  const [selectedEmotion, setSelectedEmotion] = useState(null)
  const [showChatBot, setShowChatBot] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [currentTheme, setCurrentTheme] = useState('default')

  // Your header background images - replace these URLs with your chosen images
  const headerBackgrounds = {
    default: "C:\Users\MALEBO\Desktop\AnoVent\src\components\header.jpg",
    calm: "C:\Users\MALEBO\Desktop\AnoVent\src\components\calm.jpg",
    hopeful: "C:\Users\MALEBO\Desktop\AnoVent\src\components\hopeful.jpg",
      serene: "C:\Users\MALEBO\Desktop\AnoVent\src\components\image 2.jpg"
    }

  // Simulate loading for premium experience
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  // Load sample posts with enhanced emotional depth
  useEffect(() => {
    const samplePosts = [
      {
        id: 1,
        content: "Today was one of those days where everything felt overwhelming. The deadlines kept piling up, and I found myself questioning if I'm on the right path. But then I remembered how far I've come, and that gave me a glimmer of hope. Sometimes just acknowledging the struggle is the first step toward overcoming it.",
        emotion: "stressed",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        reactions: { hugs: 24, support: 18, understanding: 32 },
        comments: [
          { 
            id: 1, 
            content: "Your self-awareness in this moment is incredibly powerful. Remember that feeling overwhelmed is temporary, and you've overcome every challenge so far. One step at a time, you've got this.", 
            timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString() 
          },
          { 
            id: 2, 
            content: "I've been in that exact place. What helped me was breaking everything down into tiny, manageable pieces. You're stronger than you think!", 
            timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString() 
          }
        ]
      },
      {
        id: 2,
        content: "After months of dedication and countless late nights, I finally presented my project today. The recognition from my team and the sense of personal accomplishment filled me with such profound pride. This journey taught me so much about resilience and believing in myself even when things got tough.",
        emotion: "proud",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        reactions: { hugs: 45, support: 28, understanding: 15 },
        comments: [
          { 
            id: 1, 
            content: "This is absolutely incredible! Your hard work and perseverance are truly inspiring. Celebrate this moment - you've earned every bit of this recognition!", 
            timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() 
          }
        ]
      },
      {
        id: 3,
        content: "Woke up this morning with a sense of deep gratitude. The way sunlight streamed through my window, the perfect cup of coffee, a thoughtful message from an old friend - these small moments reminded me of the beauty in everyday life. It's amazing how the simplest things can bring the greatest joy.",
        emotion: "happy",
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        reactions: { hugs: 18, support: 12, understanding: 25 },
        comments: []
      },
      {
        id: 4,
        content: "There's a quiet melancholy today. Missing someone who's no longer in my life. The quiet moments are the hardest, when the memories come flooding back and the silence feels overwhelming. But I'm learning that grief is just love with nowhere to go, and that's beautiful in its own way.",
        emotion: "sad",
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        reactions: { hugs: 42, support: 23, understanding: 31 },
        comments: [
          { 
            id: 1, 
            content: "Sending you so much love. Grief comes in waves, and it's okay to feel this way. The pain means the love was real and meaningful. Thank you for sharing this vulnerable part of your journey.", 
            timestamp: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString() 
          }
        ]
      },
      {
        id: 5,
        content: "Feeling incredibly anxious about an upcoming decision. The uncertainty is creating this constant buzz of worry in my mind. Trying to remember that not knowing the outcome doesn't mean I can't handle whatever comes. Breathing through the discomfort one moment at a time.",
        emotion: "anxious",
        timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
        reactions: { hugs: 33, support: 27, understanding: 41 },
        comments: [
          { 
            id: 1, 
            content: "Uncertainty is one of the hardest emotions to sit with. Your awareness of it is already a huge step. Remember that you've handled uncertainty before and came through it.", 
            timestamp: new Date(Date.now() - 9 * 60 * 60 * 1000).toISOString() 
          }
        ]
      }
    ]
    
    const loadPosts = setTimeout(() => {
      setPosts(samplePosts)
    }, 800)
    
    return () => clearTimeout(loadPosts)
  }, [])

  const addPost = (newPost) => {
    const post = {
      id: Date.now() + Math.random(),
      content: newPost.content,
      emotion: newPost.emotion,
      timestamp: new Date().toISOString(),
      reactions: { hugs: 0, support: 0, understanding: 0 },
      comments: []
    }
    setPosts(prev => [post, ...prev])
    setShowCreatePost(false)
    setSelectedEmotion(null)
    
    // Change header theme based on emotion for a dynamic experience
    if (newPost.emotion === 'happy' || newPost.emotion === 'proud') {
      setCurrentTheme('hopeful')
    } else if (newPost.emotion === 'sad' || newPost.emotion === 'anxious') {
      setCurrentTheme('calm')
    } else if (newPost.emotion === 'stressed' || newPost.emotion === 'angry') {
      setCurrentTheme('serene')
    }
  }

  const addReaction = (postId, reactionType) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            reactions: { 
              ...post.reactions, 
              [reactionType]: post.reactions[reactionType] + 1 
            } 
          }
        : post
    ))
  }

  const addComment = (postId, comment) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            comments: [...post.comments, {
              id: Date.now() + Math.random(),
              content: comment,
              timestamp: new Date().toISOString()
            }]
          }
        : post
    ))
  }

  const handleEmotionSelect = (emotion) => {
    setSelectedEmotion(emotion)
    setShowCreatePost(true)
    
    // Change header theme based on selected emotion
    if (emotion === 'happy' || emotion === 'proud') {
      setCurrentTheme('hopeful')
    } else if (emotion === 'sad' || emotion === 'anxious') {
      setCurrentTheme('calm')
    } else if (emotion === 'stressed' || emotion === 'angry') {
      setCurrentTheme('serene')
    }
  }

  const handleCreatePost = () => {
    setSelectedEmotion(null)
    setShowCreatePost(true)
  }

  const handleThemeChange = (theme) => {
    setCurrentTheme(theme)
  }

  // Loading animation
  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-animation">
          <div className="logo-loader">
            <svg width="64" height="64" viewBox="0 0 32 32" fill="none">
              <path d="M16 2C8.268 2 2 8.268 2 16C2 23.732 8.268 30 16 30C23.732 30 30 23.732 30 16C30 8.268 23.732 2 16 2Z" fill="url(#gradient)"/>
              <path d="M12 12H20M12 16H20M12 20H16" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4f46e5"/>
                  <stop offset="100%" stopColor="#818cf8"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="loading-text">
            <h2>Vent</h2>
            <p>Creating your safe space...</p>
          </div>
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      {/* Header with dynamic background image */}
      <Header backgroundImage={headerBackgrounds[currentTheme]} />
      
      <Hero onGetStarted={handleCreatePost} />
      
      <EmotionsSection onEmotionSelect={handleEmotionSelect} />
      
      <Feed 
        posts={posts}
        onCreatePost={handleCreatePost}
        onAddReaction={addReaction}
        onAddComment={addComment}
      />
      
      {/* Floating Chat Bot - Always visible */}
      <ChatBot isOpen={showChatBot} onToggle={() => setShowChatBot(!showChatBot)} />
      
      {showCreatePost && (
        <CreatePost 
          onClose={() => {
            setShowCreatePost(false)
            setSelectedEmotion(null)
          }}
          onSubmit={addPost}
          selectedEmotion={selectedEmotion}
        />
      )}

      {/* Premium Background Elements */}
      <div className="background-elements">
        <div className="floating-orb orb-1"></div>
        <div className="floating-orb orb-2"></div>
        <div className="floating-orb orb-3"></div>
      </div>

      {/* Theme selector for testing different backgrounds */}
      <div style={{
        position: 'fixed',
        top: '100px',
        right: '20px',
        background: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)',
        padding: '1rem',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
        zIndex: 999,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        fontSize: '0.8rem'
      }}>
        <strong>Header Theme:</strong>
        <button 
          onClick={() => handleThemeChange('default')}
          style={{
            background: currentTheme === 'default' ? '#4f46e5' : '#e2e8f0',
            color: currentTheme === 'default' ? 'white' : '#475569',
            border: 'none',
            padding: '0.25rem 0.5rem',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.7rem'
          }}
        >
          Default
        </button>
        <button 
          onClick={() => handleThemeChange('calm')}
          style={{
            background: currentTheme === 'calm' ? '#4f46e5' : '#e2e8f0',
            color: currentTheme === 'calm' ? 'white' : '#475569',
            border: 'none',
            padding: '0.25rem 0.5rem',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.7rem'
          }}
        >
          Calm
        </button>
        <button 
          onClick={() => handleThemeChange('hopeful')}
          style={{
            background: currentTheme === 'hopeful' ? '#4f46e5' : '#e2e8f0',
            color: currentTheme === 'hopeful' ? 'white' : '#475569',
            border: 'none',
            padding: '0.25rem 0.5rem',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.7rem'
          }}
        >
          Hopeful
        </button>
        <button 
          onClick={() => handleThemeChange('serene')}
          style={{
            background: currentTheme === 'serene' ? '#4f46e5' : '#e2e8f0',
            color: currentTheme === 'serene' ? 'white' : '#475569',
            border: 'none',
            padding: '0.25rem 0.5rem',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.7rem'
          }}
        >
          Serene
        </button>
      </div>
    </div>
  )
}

export default App