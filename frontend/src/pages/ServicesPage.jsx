import { useState, useEffect } from 'react'
import { api } from '../api/api'
import './ServicesPage.css'

function ServicesPage() {
  const [services, setServices] = useState([])
  const [content, setContent] = useState({})

  useEffect(() => {
    fetchServices()
    fetchContent()
  }, [])

  const fetchServices = async () => {
    try {
      const data = await api.getServices()
      setServices(data)
    } catch (error) {
      console.error('Failed to fetch services:', error)
    }
  }

  const fetchContent = async () => {
    try {
      const data = await api.getContent('services')
      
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

  const getIconEmoji = (icon) => {
    const iconMap = {
      'gem': '💎',
      'shield': '🛡️',
      'truck': '🚚',
      'brain': '🧠',
      'star': '⭐',
      'crown': '👑'
    }
    return iconMap[icon] || '✨'
  }

  return (
    <div className="services-page">
      <section className="services-header">
        <h1 className="animate-rise">
          {content.header?.title || 'Our Services'}
        </h1>
        <p className="animate-rise delay-1">
          {content.header?.subtitle || 'Tailored solutions for sophisticated global commerce'}
        </p>
      </section>

      <section className="services-grid-section">
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className="service-card card-neumorphic"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="service-icon">
                {getIconEmoji(service.icon)}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="services-cta">
        <div className="cta-card card-neumorphic">
          <h2>Ready to Begin?</h2>
          <p>Let us craft a bespoke solution tailored to your unique requirements.</p>
          <button className="button-accent">Contact Us</button>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
