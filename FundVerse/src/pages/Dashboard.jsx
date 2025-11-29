import React, { useEffect, useState } from 'react'
import { clearCurrentUser } from '../utils/auth'

function loadCampaigns() {
  try { return JSON.parse(localStorage.getItem('fundverse_campaigns') || '[]') } catch { return [] }
}
function saveCampaigns(list) { localStorage.setItem('fundverse_campaigns', JSON.stringify(list)) }
function loadUsers() {
  try { return JSON.parse(localStorage.getItem('fundverse_users') || '[]') } catch { return [] }
}
function saveUsers(list) { localStorage.setItem('fundverse_users', JSON.stringify(list)) }

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [tab, setTab] = useState('details') // details | projects | settings
  const [campaigns, setCampaigns] = useState([])
  const [profile, setProfile] = useState({ name: '', email: '', phone: '', role: 'student', college: '' })

  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem('fundverse_user') || 'null')
      setUser(u)
      if (u) {
        const users = loadUsers()
        const me = users.find(x => x.email.toLowerCase() === (u.email || '').toLowerCase())
        setProfile({
          name: me?.name || u.name || '',
          email: me?.email || u.email || '',
          phone: me?.phone || '',
          role: me?.role || u.role || 'student',
          college: me?.college || ''
        })
        // load campaigns for this user
        const cs = loadCampaigns().filter(c => c.creator?.email && (u.email && c.creator.email.toLowerCase() === u.email.toLowerCase()))
        setCampaigns(cs)
      }
    } catch {
      setUser(null)
    }
  }, [])

  function saveProfile(e) {
    e.preventDefault()
    // update fundverse_users
    const all = loadUsers()
    const idx = all.findIndex(u => u.email.toLowerCase() === (profile.email || '').toLowerCase())
    const updated = { name: profile.name, email: profile.email, phone: profile.phone, role: profile.role, college: profile.college, password: all[idx]?.password || '' }
    if (idx >= 0) all[idx] = updated
    else all.push(updated)
    saveUsers(all)
    // also update fundverse_user
    const current = { name: profile.name, email: profile.email, role: profile.role, loggedAt: Date.now() }
    localStorage.setItem('fundverse_user', JSON.stringify(current))
    setUser(current)
    alert('Profile saved.')
  }

  // status changes removed — projects remain in pending by default

  function deleteCampaign(campaignId) {
    if (!confirm('Delete campaign?')) return
    const all = loadCampaigns().filter(c => c.id !== campaignId)
    saveCampaigns(all)
    setCampaigns(all.filter(c => c.creator?.email && (user.email && c.creator.email.toLowerCase() === user.email.toLowerCase())))
  }

  function deleteAccount() {
    if (!confirm('Delete account and all your campaigns?')) return
    // remove user from fundverse_users and remove campaigns
    const users = loadUsers().filter(u => u.email.toLowerCase() !== (user.email || '').toLowerCase())
    saveUsers(users)
    const camps = loadCampaigns().filter(c => c.creator?.email && c.creator.email.toLowerCase() !== (user.email || '').toLowerCase())
    saveCampaigns(camps)
    clearCurrentUser()
    alert('Account deleted.')
    window.location.hash = '/'
  }

  if (!user) {
    return (
      <div className="container" style={{ padding: 24 }}>
        <h2>Not logged in</h2>
        <p>Please login to view your dashboard.</p>
      </div>
    )
  }

  return (
    <div className="container dashboard" style={{ padding: 24 }}>
      <h2 style={{ marginBottom: 12 }}>Dashboard</h2>

      <div className="tabs" style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
        <button className={`tab ${tab === 'details' ? 'active' : ''}`} onClick={() => setTab('details')}>Student Details</button>
        <button className={`tab ${tab === 'projects' ? 'active' : ''}`} onClick={() => setTab('projects')}>Projects</button>
        <button className={`tab ${tab === 'settings' ? 'active' : ''}`} onClick={() => setTab('settings')}>Settings</button>
      </div>

      {tab === 'details' && (
        <section className="card">
          <h3>Your Details</h3>
          <form onSubmit={saveProfile} style={{ marginTop: 12, display: 'grid', gap: 10 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <input value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} placeholder="Name" />
              <input value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} placeholder="College / Company Email" />
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <input value={profile.phone} onChange={e => setProfile({...profile, phone: e.target.value})} placeholder="Phone" />
              <input value={profile.college} onChange={e => setProfile({...profile, college: e.target.value})} placeholder="College / Organization" />
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <select value={profile.role} onChange={e => setProfile({...profile, role: e.target.value})}>
                <option value="student">Student</option>
                <option value="company">Company</option>
              </select>
              <div />
            </div>

            <div style={{ marginTop: 8 }}>
              <button className="btn primary" type="submit">Save Details</button>
            </div>
          </form>
        </section>
      )}

      {tab === 'projects' && (
        <section className="card">
          <h3>Your Projects</h3>
          <div className="projects-list" style={{ marginTop: 12 }}>
            {campaigns.length === 0 && <div>No projects yet.</div>}
            {campaigns.map(c => (
              <div key={c.id} className="project-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: 12, borderRadius: 8, border: '1px solid #eef2f7', marginBottom: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700 }}>{c.title}</div>
                  <div style={{ color: '#6b7280', fontSize: 13 }}>{c.tagline}</div>
                  <div style={{ fontSize: 13, marginTop: 6 }}>Target: ₹{c.targetAmount} • Status: <span className="status-badge">{c.status || 'pending'}</span></div>
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  <div style={{ padding: '10px 12px', borderRadius: 6, background: '#f3f4f6', minWidth: 120, textTransform: 'capitalize' }}>
                    {c.status || 'pending'}
                  </div>
                  <button className="btn outline" onClick={() => window.location.hash = '#/campaign/' + c.id}>View</button>
                  <button className="btn" style={{ border: '1px solid #ef4444', color: '#ef4444' }} onClick={() => deleteCampaign(c.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {tab === 'settings' && (
        <section className="card">
          <h3>Settings</h3>
          <div style={{ marginTop: 12 }}>
            <button className="btn outline" onClick={() => { clearCurrentUser(); window.location.hash = '/login' }}>Logout</button>
            <button className="btn" style={{ marginLeft: 8, border: '1px solid #ef4444', color: '#ef4444' }} onClick={deleteAccount}>Delete Account</button>
          </div>
        </section>
      )}
    </div>
  )
}