import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import CatalogPage from './pages/CatalogPage'
import AuthPage from './pages/AuthPage'
import ScrollToTop from './components/ScrollToTop'
import AIAssistant from './components/AIAssistant'
import { useAuth } from './context/AuthContext'

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col relative">
        {!isAuthenticated ? (
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            <Route path="*" element={<Navigate to="/auth" replace />} />
          </Routes>
        ) : (
          <>
            <Header />
            <div className="flex-grow">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/catalog" element={<CatalogPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
            <Footer />
            <AIAssistant />
          </>
        )}
      </div>
    </Router>
  )
}

export default App
