import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './VedasGame.css'

const vedas = [
  {
    name: 'Rigveda',
    subtitle: 'The Veda of Knowledge',
    about: 'Hymns to cosmic forces revealing creation and divine truth.',
    shloka: 'अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम्',
    meaning: 'I praise Agni, the chosen priest and invoker of sacrifice.',
    color: '#FFD700'
  },
  {
    name: 'Yajurveda',
    subtitle: 'The Veda of Action',
    about: 'Guides rituals and connects spiritual wisdom with right action.',
    shloka: 'कृण्वन्तो विश्वमार्यम्',
    meaning: 'Let us make the whole world noble.',
    color: '#DC143C'
  },
  {
    name: 'Samaveda',
    subtitle: 'The Veda of Melody',
    about: 'Music and devotional chants that uplift the mind through divine sound.',
    shloka: 'ओम् सह नाववतु सह नौ भुनक्तु',
    meaning: 'May we be protected and nourished together with great energy.',
    color: '#FFD700'
  },
  {
    name: 'Atharvaveda',
    subtitle: 'The Veda of Healing',
    about: 'Focused on health, peace, and spiritual protection in daily life.',
    shloka: 'त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्',
    meaning: 'We worship the three-eyed one who nourishes and liberates us.',
    color: '#DC143C'
  }
]

function VedasGame() {
  const [showTitle, setShowTitle] = useState(false)
  const [showCards, setShowCards] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    setTimeout(() => setShowTitle(true), 500)
    setTimeout(() => setShowCards(true), 1500)
  }, [])

  const handleBack = () => {
    navigate('/')
  }

  return (
    <div className="vedas-game">
      <button className="back-button" onClick={handleBack}>
        ← Back
      </button>

      <div className="vedas-background">
        <div className={`vedas-title ${showTitle ? 'visible' : ''}`}>
          <h1>The Four Sacred Vedas</h1>
          <p className="subtitle">Ancient Wisdom That Illuminates All Knowledge</p>
        </div>
      </div>

      <div className="vedas-section">
        <div className={`vedas-container ${showCards ? 'visible' : ''}`}>
          {vedas.map((veda, index) => (
            <div 
              key={index} 
              className="veda-card"
              style={{ 
                animationDelay: `${index * 0.2}s`,
                borderColor: veda.color
              }}
            >
              <h3 className="veda-name">{veda.name}</h3>
              <p className="veda-subtitle">{veda.subtitle}</p>
              <p className="veda-about">{veda.about}</p>
              <div className="veda-shloka">{veda.shloka}</div>
              <div className="veda-meaning">
                <span className="meaning-label">Meaning:</span>
                <p>{veda.meaning}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default VedasGame
