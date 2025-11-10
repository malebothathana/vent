import React, { useState, useEffect } from 'react'

const CreatePost = ({ onClose, onSubmit, selectedEmotion }) => {
  const [content, setContent] = useState('')
  const [emotion, setEmotion] = useState(selectedEmotion || '')
  const [characterCount, setCharacterCount] = useState(0)

  useEffect(() => {
    if (selectedEmotion) {
      setEmotion(selectedEmotion)
    }
  }, [selectedEmotion])

  useEffect(() => {
    setCharacterCount(content.length)
  }, [content])

  const emotions = [
    { id: 'happy', label: 'Happy', emoji: '😊', color: '#f59e0b' },
    { id: 'sad', label: 'Sad', emoji: '😔', color: '#6366f1' },
    { id: 'stressed', label: 'Stressed', emoji: '😫', color: '#ef4444' },
    { id: 'proud', label: 'Proud', emoji: '🥳', color: '#10b981' },
    { id: 'angry', label: 'Angry', emoji: '😠', color: '#f97316' },
    { id: 'anxious', label: 'Anxious', emoji: '😰', color: '#8b5cf6' }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (content.trim() && emotion) {
      onSubmit({
        content: content.trim(),
        emotion
      })
    }
  }

  const getPlaceholder = () => {
    const emotionObj = emotions.find(e => e.id === emotion)
    if (emotionObj) {
      return `What's making you feel ${emotionObj.label.toLowerCase()} today? Share your thoughts...`
    }
    return "What's on your mind? Share your thoughts, feelings, or experiences anonymously..."
  }

  return (
    <div className="create-post-modal" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Share Your Thoughts</h3>
          <button className="close-btn" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="emotion-selector">
            {emotions.map(emo => (
              <button
                key={emo.id}
                type="button"
                className={`emotion-option ${emotion === emo.id ? 'selected' : ''}`}
                onClick={() => setEmotion(emo.id)}
                style={{
                  borderColor: emotion === emo.id ? emo.color : undefined,
                  background: emotion === emo.id ? 
                    `linear-gradient(135deg, ${emo.color}, ${emo.color}dd)` : 
                    undefined
                }}
              >
                {emo.emoji} {emo.label}
              </button>
            ))}
          </div>

          <textarea
            className="post-input"
            placeholder={getPlaceholder()}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength={500}
          />

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem'
          }}>
            <span style={{
              color: characterCount > 400 ? '#ef4444' : 'var(--gray-500)',
              fontSize: '0.9rem',
              fontWeight: characterCount > 400 ? '600' : '400'
            }}>
              {characterCount}/500 characters
            </span>
            
            {characterCount > 400 && (
              <span style={{
                color: '#ef4444',
                fontSize: '0.8rem',
                background: '#fef2f2',
                padding: '0.25rem 0.5rem',
                borderRadius: '4px'
              }}>
                Getting long - consider being concise
              </span>
            )}
          </div>

          <button 
            type="submit" 
            className="submit-post-btn"
            disabled={!content.trim() || !emotion}
          >
            {!content.trim() || !emotion ? (
              'Please select an emotion and write something'
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{marginRight: '0.5rem'}}>
                  <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Share Anonymously
              </>
            )}
          </button>

          {/* Privacy reminder */}
          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            background: 'var(--gray-50)',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <p style={{
              margin: 0,
              color: 'var(--gray-600)',
              fontSize: '0.9rem',
              lineHeight: '1.4'
            }}>
              🔒 Your post is completely anonymous. No personal information is stored or shared.
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreatePost