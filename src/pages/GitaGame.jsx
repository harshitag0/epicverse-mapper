import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './GitaGame.css'

const gitaShlokas = [
  {
    title: 'कर्मण्येवाधिकारस्ते — Chapter 2, Verse 47',
    shloka: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन। मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥',
    meaning: 'You have the right to perform your duties, but you are not entitled to the fruits of your actions. Never consider yourself the cause of the results, and never be attached to inaction.'
  },
  {
    title: 'यदा यदा हि धर्मस्य — Chapter 4, Verse 7',
    shloka: 'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत। अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्॥',
    meaning: 'Whenever there is a decline in righteousness and an increase in unrighteousness, O Arjuna, at that time I manifest myself on earth.'
  },
  {
    title: 'योगस्थः कुरु कर्माणि — Chapter 2, Verse 48',
    shloka: 'योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय। सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते॥',
    meaning: 'Perform your duty with a balanced mind, abandoning attachment to success or failure. Such equanimity is called Yoga.'
  },
  {
    title: 'श्रेयान्स्वधर्मो विगुणः — Chapter 3, Verse 35',
    shloka: 'श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात्। स्वधर्मे निधनं श्रेयः परधर्मो भयावहः॥',
    meaning: 'It is better to perform one\'s own duty imperfectly than to perform another\'s duty perfectly. Even death in one\'s own duty is better, for another\'s duty brings danger.'
  }
]

function GitaGame() {
  const [showKrishna, setShowKrishna] = useState(false)
  const [showArjuna, setShowArjuna] = useState(false)
  const [showTitle, setShowTitle] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // Krishna appears first
    setTimeout(() => setShowKrishna(true), 500)
    // Arjuna appears after Krishna
    setTimeout(() => setShowArjuna(true), 1500)
    // Title appears last
    setTimeout(() => setShowTitle(true), 2500)
  }, [])

  const handleBack = () => {
    navigate('/')
  }

  return (
    <div className="gita-game">
      <button className="back-button" onClick={handleBack}>
        ← Back
      </button>

      <div className="game-background">
        {/* Krishna Animation */}
        <div className={`krishna ${showKrishna ? 'visible' : ''}`}>
          <img src="/krishna.jpg" alt="Lord Krishna" />
        </div>

        {/* Arjuna Animation */}
        <div className={`arjuna ${showArjuna ? 'visible' : ''}`}>
          <img src="/arjuna.jpg" alt="Arjuna" />
        </div>

        {/* Title Animation */}
        <div className={`game-title ${showTitle ? 'visible' : ''}`}>
          <h1>Enter the Timeless Teachings of Krishna</h1>
          <p className="subtitle">Bhagavad Gita — Wisdom That Transforms Forever</p>
        </div>
      </div>

      {/* Shlokas Section */}
      <div className="shlokas-section">
        <h2 className="shlokas-heading">Sacred Verses from the Bhagavad Gita</h2>
        <div className="shlokas-container">
          {gitaShlokas.map((shloka, index) => (
            <div key={index} className="gita-card">
              <h3 className="gita-title">{shloka.title}</h3>
              <div className="gita-shloka">{shloka.shloka}</div>
              <div className="gita-meaning">
                <span className="meaning-label">Meaning:</span>
                <p>{shloka.meaning}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default GitaGame
