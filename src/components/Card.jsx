import { useState, useEffect } from 'react'
import './Card.css'

function Card({ title, image, fallback, onExplore }) {
  const [currentImage, setCurrentImage] = useState(image)
  const [imageError, setImageError] = useState(false)

  const handleImageError = () => {
    console.log(`Failed to load: ${currentImage}`)
    if (currentImage === image && fallback) {
      console.log(`Trying fallback: ${fallback}`)
      setCurrentImage(fallback)
      setImageError(false)
    } else {
      setImageError(true)
    }
  }

  const handleImageLoad = () => {
    console.log(`Successfully loaded: ${currentImage}`)
    setImageError(false)
  }

  useEffect(() => {
    setCurrentImage(image)
    setImageError(false)
  }, [image])

  return (
    <div className="card">
      <h2 className="card-title">{title}</h2>
      <div className="card-image">
        {!imageError ? (
          <img 
            src={currentImage} 
            alt={title} 
            className="card-img"
            onError={handleImageError}
            onLoad={handleImageLoad}
          />
        ) : (
          <div className="placeholder">
            <span className="placeholder-icon">🖼️</span>
            <p className="placeholder-text">Add {title.toLowerCase()}.jpg to public folder</p>
          </div>
        )}
      </div>
      <button className="explore-btn" onClick={onExplore}>
        Explore
      </button>
    </div>
  )
}

export default Card
