import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import RamayanaGame from './pages/RamayanaGame.jsx'
import GitaGame from './pages/GitaGame.jsx'
import VedasGame from './pages/VedasGame.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/ramayana" element={<RamayanaGame />} />
        <Route path="/gita" element={<GitaGame />} />
        <Route path="/vedas" element={<VedasGame />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
