import React, { useState } from 'react'

export default function Admin() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!username || !password) return alert('Enter admin credentials')
    // Minimal: store admin flag (in real app validate on server)
    localStorage.setItem('fundverse_admin', JSON.stringify({ username, loggedAt: Date.now() }))
    alert('Admin logged in')
    window.location.hash = '/'
  }

  return (
    <div className="auth-page container">
      <div className="auth-card">
        <h2 className="auth-title">Admin Login</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Username
            <input value={username} onChange={e => setUsername(e.target.value)} />
          </label>

          <label>
            Password
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
          </label>

          <button type="submit" className="btn primary">Login as Admin</button>
        </form>
      </div>

      <aside className="auth-side">
        <h3>Admin Access</h3>
        <p>Admin dashboard access. This is a simple local demo — secure auth should be implemented server-side.</p>
      </aside>
    </div>
  )
}