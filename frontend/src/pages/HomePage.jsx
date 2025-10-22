import { useState, useEffect } from 'react'
import { api } from '../api/api'
import './HomePage.css'

function HomePage() {
  const [content, setContent] = useState({})
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    fetchContent()
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const fetchContent = async () => {
    try {
      const data = await api.getContent('home')
      
      const contentObj = {}
      data.forEach(item => {
        if (!contentObj[item.section]) {
          contentObj[item.section] = {}
        }
        contentObj[item.section][item.key] = item.value
      })
      
      setContent(contentObj)
    } catch (error) {
      console.error('Failed to fetch content:', error)
    }
  }

  return (
    <div className="home-page">
      <section className="hero-section">
        <div 
          className="hero-content"
          style={{
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
          }}
        >
          <h1 className="hero-title animate-rise">
            {content.hero?.title || 'Zarvis'}
          </h1>
          <h2 className="hero-subtitle animate-rise delay-1">
            {content.hero?.subtitle || 'Ultra-Luxury International Trade'}
          </h2>
          <p className="hero-description animate-rise delay-2">
            {content.hero?.description || 'Where Swiss precision meets Parisian elegance.'}
          </p>
          <button className="button-accent animate-rise delay-3">
            Discover Our Services
          </button>
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <div className="about-card card-neumorphic animate-on-scroll">
            <h2>{content.about?.title || 'The Zarvis Standard'}</h2>
            <p>{content.about?.content || 'Excellence in every transaction.'}</p>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card card-neumorphic animate-on-scroll">
            <div className="feature-icon">🔒</div>
            <h3>Absolute Discretion</h3>
            <p>Your privacy is our paramount concern. Every transaction is handled with Swiss banking-level confidentiality.</p>
          </div>
          
          <div className="feature-card card-neumorphic animate-on-scroll">
            <div className="feature-icon">✨</div>
            <h3>Impeccable Quality</h3>
            <p>We curate only the finest luxury goods, ensuring authenticity and excellence in every piece.</p>
          </div>
          
          <div className="feature-card card-neumorphic animate-on-scroll">
            <div className="feature-icon">🌍</div>
            <h3>Global Reach</h3>
            <p>Seamless international trade solutions connecting you to the world's most exclusive markets.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
