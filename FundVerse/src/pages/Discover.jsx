import React, { useEffect, useState } from 'react'

function loadCampaigns() {
  try {
    return JSON.parse(localStorage.getItem('fundverse_campaigns') || '[]')
  } catch {
    return []
  }
}

export default function Discover() {
  const [campaigns, setCampaigns] = useState([])

  useEffect(() => {
    setCampaigns(loadCampaigns())
    const onStorage = () => setCampaigns(loadCampaigns())
    window.addEventListener('storage', onStorage)
    const onHash = () => {
      if ((window.location.hash.replace('#','') || '/') === '/discover') {
        setCampaigns(loadCampaigns())
      }
    }
    window.addEventListener('hashchange', onHash)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  if (!campaigns || campaigns.length === 0) {
    return (
      <div className="container" style={{ padding: 32 }}>
        <h2>Discover Projects</h2>
        <p>No campaigns yet. Create one from the "Create" page.</p>
      </div>
    )
  }

  return (
    <div className="container" style={{ padding: 24 }}>
      <h2 style={{ marginBottom: 16 }}>Discover Projects</h2>
      <div className="campaign-list">
        {campaigns.map(c => (
          <article
            key={c.id}
            className="campaign-card"
            onClick={() => window.location.hash = '#/campaign/' + c.id} // changed: navigate to detail
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter') window.location.hash = '#/campaign/' + c.id }}
          >
            <div className="card-media">
              {c.cover ? <img src={c.cover} alt={c.title} /> : <div className="no-cover">No image</div>}
            </div>

            <div className="card-body">
              <h3 className="card-title">{c.title}</h3>
              <div className="card-tagline">{c.tagline}</div>
              <div className="card-meta">
                <span>Target: ₹{c.targetAmount}</span>
                <span> • By: {c.creator?.name || c.creator?.email || 'Unknown'}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}