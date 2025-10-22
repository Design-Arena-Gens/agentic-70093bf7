import { Link, useLocation } from 'react-router-dom'
import './Navigation.css'

function Navigation({ isAuthenticated, onLoginClick, onLogout }) {
  const location = useLocation()
  const isAdmin = location.pathname === '/admin'

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <h1>Zarvis</h1>
        </Link>
        
        <div className="nav-links">
          {!isAdmin && (
            <>
              <Link to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>
                Home
              </Link>
              <Link to="/services" className={location.pathname === '/services' ? 'nav-link active' : 'nav-link'}>
                Services
              </Link>
              <Link to="/contact" className={location.pathname === '/contact' ? 'nav-link active' : 'nav-link'}>
                Contact
              </Link>
            </>
          )}
          
          {isAuthenticated ? (
            <>
              {!isAdmin && (
                <Link to="/admin" className="nav-link">
                  Admin
                </Link>
              )}
              <button onClick={onLogout} className="button-neumorphic">
                Sign Out
              </button>
            </>
          ) : (
            <button onClick={onLoginClick} className="button-neumorphic">
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navigation
