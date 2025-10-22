const mockContent = [
  { id: 1, page: 'home', section: 'hero', key: 'title', value: 'Zarvis', type: 'text' },
  { id: 2, page: 'home', section: 'hero', key: 'subtitle', value: 'Ultra-Luxury International Trade', type: 'text' },
  { id: 3, page: 'home', section: 'hero', key: 'description', value: 'Where Swiss precision meets Parisian elegance. Discretion, security, and impeccable craftsmanship in every transaction.', type: 'text' },
  { id: 4, page: 'home', section: 'about', key: 'title', value: 'The Zarvis Standard', type: 'text' },
  { id: 5, page: 'home', section: 'about', key: 'content', value: 'We operate at the intersection of tradition and innovation, providing bespoke international trade solutions for discerning clients who demand excellence without compromise.', type: 'text' },
  { id: 6, page: 'services', section: 'header', key: 'title', value: 'Our Services', type: 'text' },
  { id: 7, page: 'services', section: 'header', key: 'subtitle', value: 'Tailored solutions for sophisticated global commerce', type: 'text' },
  { id: 8, page: 'contact', section: 'header', key: 'title', value: 'Connect With Us', type: 'text' },
  { id: 9, page: 'contact', section: 'info', key: 'email', value: 'contact@zarvis.luxury', type: 'text' },
  { id: 10, page: 'contact', section: 'info', key: 'phone', value: '+41 22 123 4567', type: 'text' }
]

const mockServices = [
  { id: 1, title: 'Luxury Goods Trading', description: 'Curated acquisition and distribution of the world\'s finest luxury products with absolute discretion.', icon: 'gem', order_index: 1, visible: 1 },
  { id: 2, title: 'Private Banking Integration', description: 'Seamless coordination with premier financial institutions for secure, confidential transactions.', icon: 'shield', order_index: 2, visible: 1 },
  { id: 3, title: 'Bespoke Logistics', description: 'White-glove transportation and customs solutions tailored to your unique requirements.', icon: 'truck', order_index: 3, visible: 1 },
  { id: 4, title: 'Market Intelligence', description: 'Exclusive insights and strategic guidance for sophisticated international commerce.', icon: 'brain', order_index: 4, visible: 1 }
]

const mockSettings = {
  company_name: 'Zarvis',
  tagline: 'Ultra-Luxury International Trade',
  contact_email: 'contact@zarvis.luxury',
  contact_phone: '+41 22 123 4567',
  address: 'Geneva, Switzerland'
}

export const mockApi = {
  login: async (username, password) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    if (username === 'admin' && password === 'admin') {
      return { token: 'mock-jwt-token', username: 'admin' }
    }
    throw new Error('Invalid credentials')
  },
  
  verifyToken: async (token) => {
    await new Promise(resolve => setTimeout(resolve, 200))
    if (token === 'mock-jwt-token') {
      return { valid: true, user: { username: 'admin' } }
    }
    throw new Error('Invalid token')
  },
  
  getContent: async (page) => {
    await new Promise(resolve => setTimeout(resolve, 300))
    if (page) {
      return mockContent.filter(c => c.page === page)
    }
    return mockContent
  },
  
  updateContent: async (id, value) => {
    await new Promise(resolve => setTimeout(resolve, 300))
    const item = mockContent.find(c => c.id === id)
    if (item) {
      item.value = value
      return item
    }
    throw new Error('Content not found')
  },
  
  getServices: async () => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return mockServices.filter(s => s.visible === 1)
  },
  
  getAllServices: async () => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return mockServices
  },
  
  updateService: async (id, updates) => {
    await new Promise(resolve => setTimeout(resolve, 300))
    const service = mockServices.find(s => s.id === id)
    if (service) {
      Object.assign(service, updates)
      return service
    }
    throw new Error('Service not found')
  },
  
  getSettings: async () => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return mockSettings
  },
  
  updateSetting: async (key, value) => {
    await new Promise(resolve => setTimeout(resolve, 300))
    mockSettings[key] = value
    return { key, value }
  }
}
