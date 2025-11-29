import React, { useEffect, useState } from 'react'

function loadCampaigns() {
  try { return JSON.parse(localStorage.getItem('fundverse_campaigns') || '[]') } catch { return [] }
}
function saveCampaigns(list) { localStorage.setItem('fundverse_campaigns', JSON.stringify(list)) }

export default function Campaign() {
  const [campaign, setCampaign] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const hash = window.location.hash.replace('#','') || '/'
    const id = hash.startsWith('/campaign/') ? hash.replace('/campaign/','') : null
    const list = loadCampaigns()
    const found = list.find(c => c.id === id)
    setCampaign(found || null)
    setNotFound(!found)
    try { setCurrentUser(JSON.parse(localStorage.getItem('fundverse_user') || 'null')) } catch { setCurrentUser(null) }
  }, [])

  if (notFound) {
    return (
      <div className="container" style={{ padding: 24 }}>
        <h2>Campaign not found</h2>
        <p>The campaign may have been removed or the link is invalid.</p>
      </div>
    )
  }

  if (!campaign) {
    return <div className="container" style={{ padding: 24 }}>Loading...</div>
  }

  const isOwner = currentUser && campaign.creator && (
    (currentUser.email && campaign.creator.email && currentUser.email.toLowerCase() === campaign.creator.email.toLowerCase())
  )

  function handleDelete() {
    if (!confirm('Delete this campaign? This action cannot be undone.')) return
    const list = loadCampaigns().filter(c => c.id !== campaign.id)
    saveCampaigns(list)
    alert('Campaign deleted.')
    window.location.hash = '/discover'
  }

  return (
    <div className="container campaign-detail" style={{ padding: 24 }}>
      <div className="detail-card">
        <div className="detail-head">
          <h1>{campaign.title}</h1>
          <div className="detail-sub">{campaign.tagline}</div>
          {isOwner && (
            <button className="btn delete" onClick={handleDelete} style={{ marginLeft: 12 }}>
              Delete
            </button>
          )}
        </div>

        <div className="detail-grid">
          <div className="detail-media">
            {campaign.cover ? <img src={campaign.cover} alt={campaign.title} /> : <div className="no-cover">No image</div>}
            {campaign.images && campaign.images.length > 0 && (
              <div className="additional-previews">
                {campaign.images.map((img, i) => <img key={i} src={img} className="preview-thumb" alt={'add' + i} />)}
              </div>
            )}
          </div>

          <div className="detail-body">
            <h3>Campaign Description</h3>
            <p style={{ whiteSpace: 'pre-wrap' }}>{campaign.description}</p>

            <h4>Funding</h4>
            <div>Target: ₹{campaign.targetAmount}</div>
            <div>Minimum contribution: ₹{campaign.minContribution}</div>
            <div>Deadline: {campaign.deadline}</div>

            <h4 style={{ marginTop: 12 }}>Creator</h4>
            <div>{campaign.creator?.name}</div>
            <div>{campaign.creator?.email}</div>
            <div>{campaign.creator?.college}</div>
            <div>{campaign.creator?.city}, {campaign.creator?.state}</div>
          </div>
        </div>
      </div>
    </div>
  )
}