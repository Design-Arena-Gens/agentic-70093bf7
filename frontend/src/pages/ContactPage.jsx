import { useState, useEffect } from 'react'
import { api } from '../api/api'
import './ContactPage.css'

function ContactPage() {
  const [content, setContent] = useState({})
  const [settings, setSettings] = useState({})

  useEffect(() => {
    fetchContent()
    fetchSettings()
  }, [])

  const fetchContent = async () => {
    try {
      const data = await api.getContent('contact')
      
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

  const fetchSettings = async () => {
    try {
      const data = await api.getSettings()
      setSettings(data)
    } catch (error) {
      console.error('Failed to fetch settings:', error)
    }
  }

  return (
    <div className="contact-page">
      <section className="contact-header">
        <h1 className="animate-rise">
          {content.header?.title || 'Connect With Us'}
        </h1>
        <p className="animate-rise delay-1">
          Begin your journey with Zarvis
        </p>
      </section>

      <section className="contact-content">
        <div className="contact-grid">
          <div className="contact-info card-neumorphic">
            <h2>Get in Touch</h2>
            <p className="contact-intro">
              We welcome inquiries from discerning clients seeking excellence in international trade.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div>
                  <h4>Email</h4>
                  <p>{content.info?.email || settings.contact_email || 'contact@zarvis.luxury'}</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <h4>Phone</h4>
                  <p>{content.info?.phone || settings.contact_phone || '+41 22 123 4567'}</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h4>Location</h4>
                  <p>{settings.address || 'Geneva, Switzerland'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-container card-neumorphic">
            <h2>Send a Message</h2>
            <form className="contact-form">
              <div className="form-group">
                <label>Name</label>
                <input 
                  type="text" 
                  className="input-neumorphic" 
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  className="input-neumorphic" 
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea 
                  className="input-neumorphic textarea" 
                  rows="5"
                  placeholder="How can we assist you?"
                  required
                ></textarea>
              </div>

              <button type="submit" className="button-accent">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
