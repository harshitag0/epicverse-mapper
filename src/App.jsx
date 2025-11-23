import { useNavigate } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Card from './components/Card'
import ShlokaCard from './components/ShlokaCard'

// Try JPG first, fallback to SVG if not found
const cards = [
  { 
    id: 1, 
    title: 'Ramayana', 
    image: '/ramayana.jpg',
    fallback: '/ramayana.svg'
  },
  { 
    id: 2, 
    title: 'Bhagavad Gita', 
    image: '/gita.jpg',
    fallback: '/gita.svg'
  },
  { 
    id: 3, 
    title: 'Vedas', 
    image: '/vedas.jpg',
    fallback: '/vedas.svg'
  },
  { 
    id: 4, 
    title: 'Upanishads', 
    image: '/upanishads.jpg',
    fallback: '/upanishads.svg'
  }
]

// Sample shlokas - you can add your own
const shlokas = [
  {
    id: 1,
    title: 'ॐ भूर्भुवः स्वः — Gayatri Mantra',
    sanskrit: 'ॐ भूर्भुवः स्वः\nतत्स॑वि॒तुर्वरे॑ण्यं॒\nभर्गो॑ दे॒वस्य॑ धीमहि।\nधियो॒ यो नः॑ प्रचो॒दया॑त्॥',
    translation: '',
    meaning: 'O Divine Light, source of all worlds — inspire and enlighten our intellect.',
    audioFile: '/gayatri.mp3'
  },
  {
    id: 2,
    title: 'कराग्रे वसते लक्ष्मी — Morning Prayer',
    sanskrit: 'कराग्रे वसते लक्ष्मीः करमध्ये सरस्वती। करमूले स्थितो ब्रह्मा प्रभाते करदर्शनम्॥',
    translation: '',
    meaning: 'At the fingertips resides Lakshmi, at the center Saraswati, at the base Brahma. Seeing the hands in the morning brings blessings.'
  },
  {
    id: 3,
    title: 'गुरुर्ब्रह्मा गुरुर्विष्णुः — Guru Mantra',
    sanskrit: 'गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः। गुरुः साक्षात् परब्रह्म तस्मै श्रीगुरवे नमः॥',
    translation: '',
    meaning: 'The Guru is Brahma, Vishnu, and Shiva. The Guru is the Supreme Truth; I bow to that Guru.'
  },
  {
    id: 4,
    title: 'सरस्वति नमस्तुभ्यं — Saraswati Vandana',
    sanskrit: 'सरस्वति नमस्तुभ्यं वरदे कामरूपिणि। विद्यारम्भं करिष्यामि सिद्धिर्भवतु मे सदा॥',
    translation: '',
    meaning: 'O Goddess Saraswati, bless me as I begin my studies. May I always succeed.'
  }
]

function App() {
  const navigate = useNavigate()

  const handleExplore = (title) => {
    console.log(`Exploring ${title}`)
    if (title === 'Ramayana') {
      navigate('/ramayana')
    } else if (title === 'Bhagavad Gita') {
      navigate('/gita')
    } else if (title === 'Vedas') {
      navigate('/vedas')
    } else {
      alert(`${title} page coming soon!`)
    }
  }

  return (
    <div className="app">
      <Navbar />
      <div className="container">
        <h1 className="title">Epicverse Mapper</h1>
        <p className="subtitle">Seeing the essence of divine lines</p>
        <div className="cards-container">
          {cards.map((card) => (
            <Card 
              key={card.id}
              title={card.title}
              image={card.image}
              fallback={card.fallback}
              onExplore={() => handleExplore(card.title)}
            />
          ))}
        </div>

        {/* Shlokas Section */}
        <div className="shlokas-section">
          <h2 className="section-title">Eternal Verses for Mind, Body & Soul</h2>
          <div className="shlokas-container">
            {shlokas.map((shloka) => (
              <ShlokaCard
                key={shloka.id}
                title={shloka.title}
                sanskrit={shloka.sanskrit}
                translation={shloka.translation}
                meaning={shloka.meaning}
                audioFile={shloka.audioFile}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
