import { useState, useEffect } from 'react'
import { api } from '../api/api'
import './AdminPanel.css'

function AdminPanel() {
  const [activeTab, setActiveTab] = useState('content')
  const [content, setContent] = useState([])
  const [services, setServices] = useState([])
  const [settings, setSettings] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchAllData()
  }, [])

  const fetchAllData = async () => {
    setLoading(true)
    try {
      await Promise.all([
        fetchContent(),
        fetchServices(),
        fetchSettings()
      ])
    } catch (error) {
      console.error('Failed to fetch data:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchContent = async () => {
    try {
      const data = await api.getContent()
      setContent(data)
    } catch (error) {
      console.error('Failed to fetch content:', error)
    }
  }

  const fetchServices = async () => {
    try {
      const token = localStorage.getItem('zarvis_token')
      const data = await api.getAllServices(token)
      setServices(data)
    } catch (error) {
      console.error('Failed to fetch services:', error)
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

  const updateContent = async (id, value) => {
    try {
      const token = localStorage.getItem('zarvis_token')
      await api.updateContent(id, value, token)
      showMessage('Content updated successfully')
      fetchContent()
    } catch (error) {
      console.error('Failed to update content:', error)
      showMessage('Failed to update content', 'error')
    }
  }

  const updateService = async (id, updates) => {
    try {
      const token = localStorage.getItem('zarvis_token')
      await api.updateService(id, updates, token)
      showMessage('Service updated successfully')
      fetchServices()
    } catch (error) {
      console.error('Failed to update service:', error)
      showMessage('Failed to update service', 'error')
    }
  }

  const updateSetting = async (key, value) => {
    try {
      const token = localStorage.getItem('zarvis_token')
      await api.updateSetting(key, value, token)
      showMessage('Setting updated successfully')
      fetchSettings()
    } catch (error) {
      console.error('Failed to update setting:', error)
      showMessage('Failed to update setting', 'error')
    }
  }

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type })
    setTimeout(() => setMessage(''), 3000)
  }

  const groupedContent = content.reduce((acc, item) => {
    if (!acc[item.page]) {
      acc[item.page] = {}
    }
    if (!acc[item.page][item.section]) {
      acc[item.page][item.section] = []
    }
    acc[item.page][item.section].push(item)
    return acc
  }, {})

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Zarvis Admin Panel</h1>
        <p>Manage your website content</p>
      </div>

      {message && (
        <div className={`admin-message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="admin-tabs">
        <button 
          className={activeTab === 'content' ? 'tab-button active' : 'tab-button'}
          onClick={() => setActiveTab('content')}
        >
          Content
        </button>
        <button 
          className={activeTab === 'services' ? 'tab-button active' : 'tab-button'}
          onClick={() => setActiveTab('services')}
        >
          Services
        </button>
        <button 
          className={activeTab === 'settings' ? 'tab-button active' : 'tab-button'}
          onClick={() => setActiveTab('settings')}
        >
          Settings
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'content' && (
          <div className="content-section">
            {Object.entries(groupedContent).map(([page, sections]) => (
              <div key={page} className="page-group">
                <h2 className="page-title">{page.charAt(0).toUpperCase() + page.slice(1)} Page</h2>
                {Object.entries(sections).map(([section, items]) => (
                  <div key={section} className="section-group card-neumorphic">
                    <h3>{section.charAt(0).toUpperCase() + section.slice(1)}</h3>
                    {items.map(item => (
                      <div key={item.id} className="content-item">
                        <label>{item.key}</label>
                        <textarea
                          className="input-neumorphic"
                          value={item.value}
                          onChange={(e) => {
                            const newContent = content.map(c => 
                              c.id === item.id ? { ...c, value: e.target.value } : c
                            )
                            setContent(newContent)
                          }}
                          onBlur={(e) => updateContent(item.id, e.target.value)}
                          rows={3}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'services' && (
          <div className="services-section">
            {services.map(service => (
              <div key={service.id} className="service-item card-neumorphic">
                <div className="service-form">
                  <div className="form-group">
                    <label>Title</label>
                    <input
                      type="text"
                      className="input-neumorphic"
                      value={service.title}
                      onChange={(e) => {
                        const newServices = services.map(s =>
                          s.id === service.id ? { ...s, title: e.target.value } : s
                        )
                        setServices(newServices)
                      }}
                      onBlur={(e) => updateService(service.id, { title: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      className="input-neumorphic"
                      value={service.description}
                      onChange={(e) => {
                        const newServices = services.map(s =>
                          s.id === service.id ? { ...s, description: e.target.value } : s
                        )
                        setServices(newServices)
                      }}
                      onBlur={(e) => updateService(service.id, { description: e.target.value })}
                      rows={3}
                    />
                  </div>

                  <div className="form-group">
                    <label>Icon</label>
                    <input
                      type="text"
                      className="input-neumorphic"
                      value={service.icon}
                      onChange={(e) => {
                        const newServices = services.map(s =>
                          s.id === service.id ? { ...s, icon: e.target.value } : s
                        )
                        setServices(newServices)
                      }}
                      onBlur={(e) => updateService(service.id, { icon: e.target.value })}
                      placeholder="gem, shield, truck, brain"
                    />
                  </div>

                  <div className="form-group">
                    <label>
                      <input
                        type="checkbox"
                        checked={service.visible === 1}
                        onChange={(e) => {
                          updateService(service.id, { visible: e.target.checked ? 1 : 0 })
                        }}
                      />
                      Visible
                    </label>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="settings-section">
            <div className="settings-group card-neumorphic">
              <h3>Global Settings</h3>
              {Object.entries(settings).map(([key, value]) => (
                <div key={key} className="setting-item">
                  <label>{key.replace(/_/g, ' ').toUpperCase()}</label>
                  <input
                    type="text"
                    className="input-neumorphic"
                    value={value}
                    onChange={(e) => {
                      setSettings({ ...settings, [key]: e.target.value })
                    }}
                    onBlur={(e) => updateSetting(key, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminPanel
