import { useState, useRef } from 'react'
import './ShlokaCard.css'

function ShlokaCard({ title, sanskrit, translation, meaning, audioFile }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)

  const handleAudioClick = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  const handleAudioEnded = () => {
    setIsPlaying(false)
  }

  return (
    <div className="shloka-card">
      <div className="shloka-content">
        <h3 className="shloka-title">{title}</h3>
        <div className="shloka-sanskrit">{sanskrit}</div>
        {translation && (
          <div className="shloka-translation">
            <span className="translation-label">अनुवाद |</span>
            <p>{translation}</p>
          </div>
        )}
        {meaning && (
          <div className="shloka-meaning">
            <span className="meaning-label">अर्थ |</span>
            <p>{meaning}</p>
          </div>
        )}
        
        {audioFile && (
          <>
            <button 
              className="audio-button" 
              onClick={handleAudioClick}
              aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
            >
              {isPlaying ? '⏸️' : '🔊'}
            </button>
            <audio 
              ref={audioRef} 
              src={audioFile}
              onEnded={handleAudioEnded}
            />
          </>
        )}
      </div>
    </div>
  )
}

export default ShlokaCard
