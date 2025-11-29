import React, { useEffect, useState } from 'react'
import logoPrimary from '../assets/primaryLogo.jpg'
import { getCurrentUser, clearCurrentUser } from '../utils/auth'

export default function Header({ currentRoute = '/' }) {
  const [user, setUser] = useState(() => getCurrentUser())

  useEffect(() => {
    const onStorage = () => setUser(getCurrentUser())
    const onCustom = (ev) => setUser(ev?.detail ?? getCurrentUser())

    window.addEventListener('storage', onStorage)                    // other tabs/windows
    window.addEventListener('fundverse_user_changed', onCustom)      // same-tab updates

    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('fundverse_user_changed', onCustom)
    }
  }, [])

  const isActive = (path) => {
    if (path === '/' && (currentRoute === '/' || currentRoute === '')) return true
    return currentRoute === path
  }

  function handleLogout() {
    clearCurrentUser()
    window.location.hash = '/'
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="logo-wrap">
          <img src={logoPrimary} alt="FundVerse" className="logo-img" />
        </div>

        <nav className="nav">
          <a className={`nav-link ${isActive('/') ? 'active' : ''}`} href="#/">Home</a>
          <a className={`nav-link ${isActive('/discover') ? 'active' : ''}`} href="#/discover">Discover</a>
          <a className={`nav-link ${isActive('/create') ? 'active' : ''}`} href="#/create">Create</a>
          {!user && <a className={`nav-link ${isActive('/login') ? 'active' : ''}`} href="#/login">Login</a>}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {user ? (
            <>
              {/* clicking the profile name opens the dashboard */}
              <a
                href="#/dashboard"
                className="profile-link"
                style={{ color: '#0f172a', fontWeight: 600, cursor: 'pointer', textDecoration: 'none' }}
              >
                {user.name || user.email}
              </a>

              <button
                className="btn logout"
                onClick={handleLogout}
                style={{ border: '1px solid #ef4444', background: 'transparent', color: '#ef4444' }}
              >
                Logout
              </button>
            </>
          ) : null}
        </div>
      </div>
    </header>
  )
}