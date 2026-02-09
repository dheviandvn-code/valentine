import { useState, useEffect, useRef } from 'react'
import './App.css'

// Floating Heart Component
function FloatingHeart({ delay, left, size, color }) {
  return (
    <div
      className="floating-heart"
      style={{
        left: `${left}%`,
        animationDelay: `${delay}s`,
        fontSize: `${size}rem`,
        color: color
      }}
    >
      ❤
    </div>
  )
}

// Heart Rain Component
function HeartRain() {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        left: Math.random() * 100,
        animationDuration: 3 + Math.random() * 4,
        fontSize: 1 + Math.random() * 2,
        color: ['#ff6b9d', '#ff8a80', '#f48fb1', '#ce93d8', '#ffb74d'][Math.floor(Math.random() * 5)]
      }
      setHearts(prev => [...prev.slice(-50), newHeart])
    }, 300)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="heart-rain">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="falling-heart"
          style={{
            left: `${heart.left}%`,
            animationDuration: `${heart.animationDuration}s`,
            fontSize: `${heart.fontSize}rem`,
            color: heart.color
          }}
        >
          ❤
        </div>
      ))}
    </div>
  )
}

// Typewriter Effect Component
function Typewriter({ text, speed = 50 }) {
  const [displayedText, setDisplayedText] = useState('')
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[index])
        setIndex(prev => prev + 1)
      }, speed)
      return () => clearTimeout(timeout)
    }
  }, [index, text, speed])

  return <span>{displayedText}</span>
}

// Surprise Message Component
function SurpriseMessage({ onClose }) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="surprise-overlay" onClick={onClose}>
      <div className="surprise-content" onClick={e => e.stopPropagation()}>
        <div className="surprise-hearts">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="surprise-heart" style={{ animationDelay: `${i * 0.2}s` }}>
              ❤
            </span>
          ))}
        </div>
        <h2 className="surprise-title">You Are My Valentine! 💕</h2>
        <p className="surprise-text">
          Every moment with you is a blessing. You make my life complete
          and fill it with endless joy and love. ❤️
        </p>
        <button className="surprise-close" onClick={onClose}>
          Close 💝
        </button>
      </div>
    </div>
  )
}

// Music Player Component
function MusicPlayer({ isPlaying, setIsPlaying }) {
  const audioRef = useRef(null)

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => {})
      } else {
        audioRef.current.pause()
      }
    }
  }, [isPlaying])

  return (
    <>
      <audio ref={audioRef} loop>
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
      </audio>
      <button
        className={`music-btn ${isPlaying ? 'playing' : ''}`}
        onClick={() => setIsPlaying(!isPlaying)}
      >
        {isPlaying ? '🔊' : '🔇'}
      </button>
    </>
  )
}

// Main Card Component
function Card() {
  const [isOpen, setIsOpen] = useState(false)
  const [showSurprise, setShowSurprise] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [recipientName, setRecipientName] = useState('My Love')

  const messages = [
    "My Dearest " + recipientName + ",",
    "",
    "On this Valentine's Day,",
    "I want to tell you how much",
    "you mean to me...",
    "",
    "You are my sunshine on cloudy days,",
    "My laughter when I'm sad,",
    "My comfort when I'm tired,",
    "And my greatest adventure always.",
    "",
    "Every heartbeat whispers your name,",
    "Every breath I take sings your love.",
    "You are my everything! 💕",
    "",
    "Forever yours,",
    "With all my love,",
    "❤️ Happy Valentine's Day! ❤️"
  ]

  return (
    <div className="app">
      <HeartRain />
      
      {/* Floating Hearts Background */}
      {[...Array(8)].map((_, i) => (
        <FloatingHeart
          key={i}
          delay={i * 0.5}
          left={10 + i * 10}
          size={1 + Math.random()}
          color={['#ff6b9d', '#ff8a80', '#f48fb1', '#ce93d8'][i % 4]}
        />
      ))}

      <MusicPlayer isPlaying={isPlaying} setIsPlaying={setIsPlaying} />

      <div className="card-container">
        <div className={`card ${isOpen ? 'open' : ''}`}>
          {/* Front of Card */}
          <div className="card-front">
            <div className="front-content">
              <div className="beating-heart">
                <span className="heart-icon">❤</span>
                <div className="heart-glow"></div>
              </div>
              
              <h1 className="main-title">Happy Valentine's Day</h1>
              <p className="subtitle">A special message awaits you...</p>
              
              <div className="name-input-container">
                <input
                  type="text"
                  placeholder="Enter name..."
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="name-input"
                />
              </div>
              
              <button className="open-btn" onClick={() => setIsOpen(true)}>
                <span className="btn-icon">💌</span>
                Open Card
              </button>
            </div>
          </div>

          {/* Inside of Card */}
          <div className="card-back">
            <div className="back-content">
              <div className="decoration-hearts">
                {[...Array(12)].map((_, i) => (
                  <span
                    key={i}
                    className="decoration-heart"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`
                    }}
                  >
                    ❤
                  </span>
                ))}
              </div>
              
              <div className="message-container">
                {messages.map((line, index) => (
                  <p key={index} className="message-line" style={{ animationDelay: `${index * 0.3}s` }}>
                    {line}
                  </p>
                ))}
              </div>
              
              <div className="signature">
                <span className="signature-heart">❤</span>
                <span className="signature-text">With Love</span>
              </div>
              
              <button 
                className="surprise-btn"
                onClick={() => setShowSurprise(true)}
              >
                Click for a Surprise! 🎁
              </button>
              
              <button className="close-btn" onClick={() => setIsOpen(false)}>
                Close Card
              </button>
            </div>
          </div>
        </div>
      </div>

      {showSurprise && (
        <SurpriseMessage onClose={() => setShowSurprise(false)} />
      )}
    </div>
  )
}

function App() {
  return <Card />
}

export default App
