import React, { useState } from 'react'

const Feed = ({ posts, onCreatePost, onAddReaction, onAddComment }) => {
  const [expandedPost, setExpandedPost] = useState(null)
  const [commentInputs, setCommentInputs] = useState({})

  const formatTime = (timestamp) => {
    const now = new Date()
    const postTime = new Date(timestamp)
    const diffInHours = (now - postTime) / (1000 * 60 * 60)
    
    if (diffInHours < 1) {
      const minutes = Math.floor(diffInHours * 60)
      return `${minutes}m ago`
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`
    } else {
      return `${Math.floor(diffInHours / 24)}d ago`
    }
  }

  const handleAddComment = (postId) => {
    const comment = commentInputs[postId]?.trim()
    if (comment) {
      onAddComment(postId, comment)
      setCommentInputs(prev => ({ ...prev, [postId]: '' }))
    }
  }

  const toggleComments = (postId) => {
    setExpandedPost(expandedPost === postId ? null : postId)
  }

  return (
    <section id="feed" className="feed-section">
      <h2 className="feed-title">Community Feed</h2>
      <p className="feed-subtitle">
        Read stories from our community. Every post is a window into someone's journey.
      </p>
      
      <button className="create-post-button" onClick={onCreatePost}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 4V20M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        Share Your Story
      </button>

      <div className="posts-grid">
        {posts.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem',
            color: 'var(--gray-500)',
            background: 'var(--white)',
            borderRadius: '24px',
            boxShadow: 'var(--shadow-lg)'
          }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" style={{marginBottom: '1rem', opacity: 0.5}}>
              <path d="M12 4V20M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <h3 style={{marginBottom: '0.5rem', color: 'var(--gray-700)'}}>No posts yet</h3>
            <p>Be the first to share your thoughts and inspire others</p>
          </div>
        ) : (
          posts.map(post => (
            <div key={post.id} className="post-card">
              <div className="post-header">
                <span className={`emotion-tag ${post.emotion}`}>
                  {post.emotion.charAt(0).toUpperCase() + post.emotion.slice(1)}
                </span>
                <span className="post-time">
                  {formatTime(post.timestamp)}
                </span>
              </div>
              
              <div className="post-text">
                {post.content}
              </div>

              <div className="post-reactions">
                <div 
                  className="reaction"
                  onClick={() => onAddReaction(post.id, 'hugs')}
                >
                  <span>🤗</span>
                  <span>{post.reactions.hugs}</span>
                </div>
                <div 
                  className="reaction"
                  onClick={() => onAddReaction(post.id, 'support')}
                >
                  <span>💝</span>
                  <span>{post.reactions.support}</span>
                </div>
                <div 
                  className="reaction"
                  onClick={() => onAddReaction(post.id, 'understanding')}
                >
                  <span>💭</span>
                  <span>{post.reactions.understanding}</span>
                </div>
              </div>

              {/* Comments Section */}
              {(post.comments.length > 0 || expandedPost === post.id) && (
                <div className="comments-section" style={{
                  marginTop: '2rem',
                  paddingTop: '2rem',
                  borderTop: '1px solid var(--gray-200)'
                }}>
                  <h4 style={{
                    marginBottom: '1rem',
                    color: 'var(--gray-700)',
                    fontSize: '1.1rem'
                  }}>
                    Supportive Responses ({post.comments.length})
                  </h4>
                  
                  {post.comments.map(comment => (
                    <div key={comment.id} className="comment" style={{
                      background: 'var(--gray-50)',
                      padding: '1rem 1.25rem',
                      borderRadius: '12px',
                      marginBottom: '0.75rem'
                    }}>
                      <p style={{margin: 0, color: 'var(--gray-700)', lineHeight: '1.5'}}>
                        {comment.content}
                      </p>
                      <small style={{
                        color: 'var(--gray-500)',
                        fontSize: '0.8rem',
                        marginTop: '0.5rem',
                        display: 'block'
                      }}>
                        {formatTime(comment.timestamp)}
                      </small>
                    </div>
                  ))}

                  {/* Add Comment */}
                  <div className="add-comment" style={{
                    display: 'flex',
                    gap: '0.75rem',
                    marginTop: '1rem'
                  }}>
                    <input
                      type="text"
                      placeholder="Add a supportive comment..."
                      value={commentInputs[post.id] || ''}
                      onChange={(e) => setCommentInputs(prev => ({
                        ...prev,
                        [post.id]: e.target.value
                      }))}
                      onKeyPress={(e) => e.key === 'Enter' && handleAddComment(post.id)}
                      style={{
                        flex: 1,
                        padding: '0.75rem 1rem',
                        border: '1px solid var(--gray-300)',
                        borderRadius: '20px',
                        fontSize: '0.9rem',
                        outline: 'none'
                      }}
                    />
                    <button
                      onClick={() => handleAddComment(post.id)}
                      style={{
                        background: 'var(--primary-600)',
                        color: 'white',
                        border: 'none',
                        padding: '0.75rem 1.25rem',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontSize: '0.9rem'
                      }}
                    >
                      Send
                    </button>
                  </div>
                </div>
              )}

              {/* Toggle Comments Button */}
              {post.comments.length > 0 && expandedPost !== post.id && (
                <button
                  onClick={() => toggleComments(post.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--primary-600)',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    marginTop: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <span>View {post.comments.length} comments</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default Feed