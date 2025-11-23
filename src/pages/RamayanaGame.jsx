import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './RamayanaGame.css'

const kandas = [
  {
    title: 'Bāla Kāṇḍa',
    shloka: 'तपःस्वाध्यायनिरतं तपस्वी वाग्विदां वरम् । नारदं परिपप्रच्छ वाल्मीकिर्मुनिपुङ्गवम् ॥',
    meaning: 'Valmiki asks the great sage Narada to describe a perfect human being who embodies truth, courage, and virtue.'
  },
  {
    title: 'Ayodhyā Kāṇḍa',
    shloka: 'न त्वहं कामये राज्यं न स्वर्गं नापुनर्भवम् । कामये द्वारकं कृष्ण त्वद्भक्तोऽहं भवेद् ध्रुवम् ॥',
    meaning: 'I do not desire kingdom, heaven, or rebirth — I desire only unbroken devotion to you.'
  },
  {
    title: 'Araṇya Kāṇḍa',
    shloka: 'अपि स्वर्णमयी लंका न मे लक्ष्मण रोचते । जननी जन्मभूमिश्च स्वर्गादपि गरीयसी ॥',
    meaning: 'O Lakshmana, even a golden Lanka does not please me. Mother and motherland are greater than heaven.'
  },
  {
    title: 'Kiṣkindhā Kāṇḍa',
    shloka: 'यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः । तत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम ॥',
    meaning: 'Where there is righteousness, divine strength, and devotion — victory is certain.'
  },
  {
    title: 'Sundara Kāṇḍa',
    shloka: 'यत्र यत्र रघुनाथ कीर्तनं तत्र तत्र कृतमस्तकाञ्जलिम् । बाष्पवारी परिपूर्ण लोचनं मारुतिं नमत राक्षसान्तकम् ॥',
    meaning: 'Wherever the name of Lord Rama is sung, there stands Hanuman with folded hands and tear-filled eyes. We bow to him who destroys negativity.'
  },
  {
    title: 'Yuddha Kāṇḍa',
    shloka: 'धर्मो रक्षति रक्षितः',
    meaning: 'Dharma protects the one who protects it.'
  },
  {
    title: 'Uttara Kāṇḍa',
    shloka: 'सत्यं ब्रूयात् प्रियं ब्रूयात् न ब्रूयात् सत्यमप्रियम्',
    meaning: 'Speak truth, speak pleasantly, but never speak truth in a hurtful way.'
  }
]

function RamayanaGame() {
  const [showTemple, setShowTemple] = useState(false)
  const [showRama, setShowRama] = useState(false)
  const [showTitle, setShowTitle] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // Temple appears first
    setTimeout(() => setShowTemple(true), 500)
    // Rama appears after temple
    setTimeout(() => setShowRama(true), 1500)
    // Title appears last
    setTimeout(() => setShowTitle(true), 2500)
  }, [])

  const handleStart = () => {
    console.log('Starting Ramayana Game')
    // Add your game logic here
  }

  const handleBack = () => {
    navigate('/')
  }

  return (
    <div className="ramayana-game">
      <button className="back-button" onClick={handleBack}>
        ← Back
      </button>

      <div className="game-background">
        {/* Temple Animation - Fullscreen */}
        <div className={`temple ${showTemple ? 'visible' : ''}`}>
          <img src="/temple.jpg" alt="Temple" />
        </div>

        {/* Rama Animation */}
        <div className={`rama ${showRama ? 'visible' : ''}`}>
          <img src="/rama.jpg" alt="Lord Rama" />
        </div>

        {/* Title Animation */}
        <div className={`game-title ${showTitle ? 'visible' : ''}`}>
          <h1>Embark on a Divine Adventure</h1>
          <p className="subtitle">Ramayana — A Story That Lives Forever</p>
        </div>
      </div>

      {/* Kandas Section */}
      <div className="kandas-section">
        <h2 className="kandas-heading">The Seven Kāṇḍas of Ramayana</h2>
        <div className="kandas-container">
          {kandas.map((kanda, index) => (
            <div key={index} className="kanda-card">
              <h3 className="kanda-title">{kanda.title}</h3>
              <div className="kanda-shloka">{kanda.shloka}</div>
              <div className="kanda-meaning">
                <span className="meaning-label">Meaning:</span>
                <p>{kanda.meaning}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RamayanaGame
