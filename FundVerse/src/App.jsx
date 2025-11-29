import React, { useEffect, useState } from 'react'
import Home from './pages/Home.jsx'
import Discover from './pages/Discover.jsx'
import Create from './pages/Create.jsx'
import Login from './pages/Login.jsx'
import Admin from './pages/Admin.jsx'
import Campaign from './pages/Campaign.jsx'
import Dashboard from './pages/Dashboard.jsx'   // added
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import FloatingToggle from './components/FloatingToggle.jsx'
import './App.css'

export default function App() {
  const getRoute = () => (window.location.hash ? window.location.hash.replace('#','') : '/')
  const [route, setRoute] = useState(getRoute())

  useEffect(() => {
    const onHash = () => setRoute(getRoute())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  let Page = null
  if (route === '/' || route === '') Page = Home
  else if (route === '/discover') Page = Discover
  else if (route === '/create') Page = Create
  else if (route === '/login') Page = Login
  else if (route === '/admin') Page = Admin
  else if (route === '/dashboard') Page = Dashboard     // mapping
  else if (route.startsWith('/campaign/')) Page = Campaign
  else Page = Home

  return (
    <>
      <Header currentRoute={route || '/'} />
      <main style={{ minHeight: '60vh' }}>
        <Page />
      </main>

      {/* show toggle only on the login page */}
      {route === '/login' && <FloatingToggle />}

      <Footer />
    </>
  )
}
