import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom' // Import the tools
import './index.css'
import App from './App.jsx'
import Watchlist from './Watchlist.jsx'
import Profile from './Profile.jsx'
import Auth from './Auth.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
       
        <Route path="/" element={<App />} />
        
        
        <Route path="/watchlist" element={<Watchlist />} />

        <Route path='/auth' element={<Auth />} />

        <Route path='/profile' element={<Profile />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
