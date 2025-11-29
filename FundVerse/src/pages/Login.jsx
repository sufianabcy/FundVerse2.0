import React, { useState } from 'react'
import { setCurrentUser } from '../utils/auth'

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('fundverse_users') || '[]')
  } catch {
    return []
  }
}

function saveUsers(list) {
  localStorage.setItem('fundverse_users', JSON.stringify(list))
}

export default function Login() {
  const [isSignup, setIsSignup] = useState(false)
  const [role, setRole] = useState('student')

  // login state
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // signup state
  const [name, setName] = useState('')
  const [signupEmail, setSignupEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [signupPassword, setSignupPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  function handleLogin(e) {
    e.preventDefault()
    if (!email || !password) return alert('Email and password required')
    const users = getUsers()
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.role === role)
    if (!found) return alert('No matching user — check role / email / password or sign up.')
    const user = { role: found.role, email: found.email, name: found.name || '', loggedAt: Date.now() }
    setCurrentUser(user)
    alert('Logged in as ' + found.role)
    window.location.hash = '/dashboard'   // unchanged redirect
  }

  function handleSignup(e) {
    e.preventDefault()
    if (!name || !signupEmail || !phone || !signupPassword || !confirmPassword) return alert('All fields required')
    if (signupPassword !== confirmPassword) return alert('Passwords do not match')
    if (!/^\d{7,15}$/.test(phone)) return alert('Enter a valid phone number (digits only)')
    const users = getUsers()
    const exists = users.find(u => u.email.toLowerCase() === signupEmail.toLowerCase())
    if (exists) return alert('An account with this email already exists')
    const newUser = {
      name,
      role,
      email: signupEmail,
      phone,
      password: signupPassword,
      createdAt: Date.now(),
    }
    users.push(newUser)
    saveUsers(users)
    // auto-login after signup
    setCurrentUser({ role, email: signupEmail, name, loggedAt: Date.now() })
    alert('Account created and logged in as ' + role)
    window.location.hash = '/dashboard'   // unchanged
  }

  return (
    <div className="auth-page container">
      <div className="auth-card">
        <div className="auth-switch" style={{ marginBottom: 18 }}>
          <button
            className={`switch-btn ${!isSignup ? 'active' : ''}`}
            onClick={() => setIsSignup(false)}
            type="button"
          >
            Login
          </button>
          <button
            className={`switch-btn ${isSignup ? 'active' : ''}`}
            onClick={() => setIsSignup(true)}
            type="button"
          >
            Sign Up
          </button>
        </div>

        {!isSignup ? (
          <>
            <h2 className="auth-title">Login</h2>
            <form onSubmit={handleLogin} className="auth-form">
              <label>
                Role
                <select value={role} onChange={e => setRole(e.target.value)}>
                  <option value="student">Student</option>
                  <option value="company">Company</option>
                </select>
              </label>

              <label>
                Email
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
              </label>

              <label>
                Password
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
              </label>

              <button type="submit" className="btn primary">Login</button>
            </form>
          </>
        ) : (
          <>
            <h2 className="auth-title">Sign Up</h2>
            <form onSubmit={handleSignup} className="auth-form">
              <label>
                Role
                <select value={role} onChange={e => setRole(e.target.value)}>
                  <option value="student">Student</option>
                  <option value="company">Company</option>
                </select>
              </label>

              <label>
                Name
                <input value={name} onChange={e => setName(e.target.value)} />
              </label>

              <label>
                College / Company Email
                <input type="email" value={signupEmail} onChange={e => setSignupEmail(e.target.value)} />
              </label>

              <label>
                Phone number
                <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="digits only" />
              </label>

              <label>
                Password
                <input type="password" value={signupPassword} onChange={e => setSignupPassword(e.target.value)} />
              </label>

              <label>
                Confirm password
                <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
              </label>

              <button type="submit" className="btn primary">Create account</button>
            </form>
          </>
        )}
      </div>

      <aside className="auth-side">
        <h3>{isSignup ? 'Create your account' : 'Welcome back'}</h3>
        <p style={{ color: '#e6eefc' }}>
          {isSignup
            ? 'Sign up as a student or company using your college/company email. After signing up you will be logged in automatically.'
            : 'Use your account to access FundVerse. Students and companies can login here. Admin access available via corner button.'}
        </p>
      </aside>
    </div>
  )
}