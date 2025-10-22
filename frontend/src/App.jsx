import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { api } from './api/api'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import ContactPage from './pages/ContactPage'
import AdminPanel from './pages/AdminPanel'
import LoginModal from './components/LoginModal'
import Navigation from './components/Navigation'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('zarvis_token')
    if (token) {
      verifyToken(token)
    }
  }, [])

  const verifyToken = async (token) => {
    try {
      await api.verifyToken(token)
      setIsAuthenticated(true)
    } catch (error) {
      console.error('Token verification failed:', error)
      localStorage.removeItem('zarvis_token')
      setIsAuthenticated(false)
    }
  }

  const handleLogin = (token) => {
    localStorage.setItem('zarvis_token', token)
    setIsAuthenticated(true)
    setShowLoginModal(false)
  }

  const handleLogout = () => {
    localStorage.removeItem('zarvis_token')
    setIsAuthenticated(false)
  }

  return (
    <Router>
      <div className="app">
        <Navigation 
          isAuthenticated={isAuthenticated}
          onLoginClick={() => setShowLoginModal(true)}
          onLogout={handleLogout}
        />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route 
            path="/admin" 
            element={
              isAuthenticated ? <AdminPanel /> : <Navigate to="/" replace />
            } 
          />
        </Routes>

        {showLoginModal && (
          <LoginModal 
            onClose={() => setShowLoginModal(false)}
            onLogin={handleLogin}
          />
        )}
      </div>
    </Router>
  )
}

export default App
