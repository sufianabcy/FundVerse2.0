import React, { useState } from 'react'

function readFileAsDataURL(file) {
  return new Promise((res, rej) => {
    const reader = new FileReader()
    reader.onload = () => res(reader.result)
    reader.onerror = rej
    reader.readAsDataURL(file)
  })
}

export default function Create() {
  // Basic details
  const [title, setTitle] = useState('')
  const [tagline, setTagline] = useState('')
  const [description, setDescription] = useState('')

  // Funding
  const [targetAmount, setTargetAmount] = useState('')
  const [minContribution, setMinContribution] = useState('')
  const [deadline, setDeadline] = useState('')

  // Visuals
  const [coverPreview, setCoverPreview] = useState(null)
  const [additionalPreviews, setAdditionalPreviews] = useState([])

  // Contact
  const [creatorName, setCreatorName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [college, setCollege] = useState('')
  const [city, setCity] = useState('')
  const [stateVal, setStateVal] = useState('')
  const [idProofPreview, setIdProofPreview] = useState(null)

  const maxImageSize = 5 * 1024 * 1024 // 5MB

  async function handleCoverChange(e) {
    const f = e.target.files && e.target.files[0]
    if (!f) return
    if (f.size > maxImageSize) return alert('Cover image too large (max 5MB)')
    const data = await readFileAsDataURL(f)
    setCoverPreview(data)
  }

  async function handleAdditionalChange(e) {
    const files = Array.from(e.target.files || [])
    const filtered = files.filter(f => f.size <= maxImageSize)
    if (filtered.length !== files.length) alert('Some files were ignored (max 5MB each)')
    const arr = await Promise.all(filtered.map(readFileAsDataURL))
    setAdditionalPreviews(arr)
  }

  async function handleIdProofChange(e) {
    const f = e.target.files && e.target.files[0]
    if (!f) return
    if (f.size > maxImageSize) return alert('ID proof too large (max 5MB)')
    const data = await readFileAsDataURL(f)
    setIdProofPreview(data)
  }

  function validateRequired() {
    if (!title.trim()) return 'Campaign title is required'
    if (!tagline.trim()) return 'Campaign tagline is required'
    if (!description.trim() || description.trim().length < 20) return 'Campaign description (min 20 chars) required'
    if (!targetAmount || Number(targetAmount) <= 0) return 'Target amount must be greater than 0'
    if (!minContribution || Number(minContribution) <= 0) return 'Minimum contribution must be greater than 0'
    if (!deadline) return 'Campaign deadline is required'
    if (!coverPreview) return 'Cover image is required'
    if (!creatorName.trim()) return 'Creator name is required'
    if (!contactEmail.trim()) return 'Contact email is required'
    if (!college.trim()) return 'College / Organization is required'
    if (!city.trim() || !stateVal.trim()) return 'City and State are required'
    if (!idProofPreview) return 'ID proof is required'
    return null
  }

  function saveCampaignObject(obj) {
    try {
      const list = JSON.parse(localStorage.getItem('fundverse_campaigns') || '[]')
      list.unshift(obj)
      localStorage.setItem('fundverse_campaigns', JSON.stringify(list))
    } catch (e) {
      console.error(e)
      localStorage.setItem('fundverse_campaigns', JSON.stringify([obj]))
    }
  }

  function handlePreview(e) {
    e.preventDefault()
    const candidate = {
      title, tagline, description, targetAmount, minContribution, deadline,
      coverPreview, additionalPreviews, creatorName, contactEmail, college, city, state: stateVal,
      idProofPreview, previewAt: Date.now()
    }
    sessionStorage.setItem('fundverse_preview', JSON.stringify(candidate))
    alert('Preview saved to session. You can implement a preview page to read it.')
  }

  function handleSubmit(e) {
    e.preventDefault()
    const err = validateRequired()
    if (err) return alert(err)
    const campaign = {
      id: 'c_' + Date.now(),
      title, tagline, description,
      targetAmount: Number(targetAmount),
      minContribution: Number(minContribution),
      deadline,
      cover: coverPreview,
      images: additionalPreviews,
      creator: { name: creatorName, email: contactEmail, college, city, state: stateVal },
      idProof: idProofPreview,
      createdAt: Date.now(),
      status: 'pending' // default status set to pending
    }
    saveCampaignObject(campaign)
    alert('Campaign saved locally. (stored in localStorage key: fundverse_campaigns)')
    // optional redirect
    window.location.hash = '/discover'
  }

  return (
    <div className="container create-page" style={{ padding: '28px 0' }}>
      <h1 style={{ marginBottom: 18 }}>Start Your Campaign</h1>

      <form onSubmit={handleSubmit}>
        {/* Basic Details */}
        <section className="card">
          <h3>Basic Details</h3>
          <div className="row">
            <div className="col2">
              <label>Campaign Title *</label>
              <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., AI-Powered Soil Health Scanner" />
            </div>
            <div className="col2">
              <label>Campaign Tagline *</label>
              <input value={tagline} onChange={e => setTagline(e.target.value)} placeholder="A short, compelling tagline" />
            </div>
          </div>

          <label style={{ marginTop: 12 }}>Campaign Description *</label>
          <textarea rows="6" value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe your idea in detail..." />
        </section>

        {/* Funding Details */}
        <section className="card">
          <h3>Funding Details</h3>
          <div className="row">
            <div className="col2">
              <label>Target Amount (₹) *</label>
              <input type="number" value={targetAmount} onChange={e => setTargetAmount(e.target.value)} placeholder="50000" />
            </div>
            <div className="col2">
              <label>Minimum Contribution (₹) *</label>
              <input type="number" value={minContribution} onChange={e => setMinContribution(e.target.value)} placeholder="500" />
            </div>
          </div>

          <label style={{ marginTop: 12 }}>Campaign Deadline *</label>
          <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
        </section>

        {/* Visuals */}
        <section className="card">
          <h3>Visuals</h3>
          <label>Cover Image * (JPG/PNG, max 5MB)</label>
          <input type="file" accept="image/*" onChange={handleCoverChange} />
          {coverPreview && <img src={coverPreview} alt="cover" className="preview-image" />}

          <label style={{ marginTop: 12 }}>Additional Images (optional)</label>
          <input type="file" accept="image/*" multiple onChange={handleAdditionalChange} />
          <div className="additional-previews">
            {additionalPreviews.map((p, i) => <img key={i} src={p} className="preview-thumb" alt={'add' + i} />)}
          </div>
        </section>

        {/* Contact & Verification */}
        <section className="card">
          <h3>Contact & Verification</h3>
          <div className="row">
            <div className="col2">
              <label>Creator Name *</label>
              <input value={creatorName} onChange={e => setCreatorName(e.target.value)} placeholder="Your full name" />
            </div>
            <div className="col2">
              <label>Contact Email *</label>
              <input type="email" value={contactEmail} onChange={e => setContactEmail(e.target.value)} placeholder="your.email@college.edu" />
            </div>
          </div>

          <label style={{ marginTop: 12 }}>Organization / College *</label>
          <input value={college} onChange={e => setCollege(e.target.value)} placeholder="e.g., IIT Bombay" />

          <div className="row" style={{ marginTop: 12 }}>
            <div className="col2">
              <label>City *</label>
              <input value={city} onChange={e => setCity(e.target.value)} placeholder="e.g., Bangalore" />
            </div>
            <div className="col2">
              <label>State *</label>
              <input value={stateVal} onChange={e => setStateVal(e.target.value)} placeholder="e.g., Karnataka" />
            </div>
          </div>

          <label style={{ marginTop: 12 }}>ID Proof * (Aadhaar / PAN / College ID, max 5MB)</label>
          <input type="file" accept="image/*,application/pdf" onChange={handleIdProofChange} />
          {idProofPreview && <div className="id-preview">ID uploaded</div>}
        </section>

        <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
          <button className="btn outline" onClick={handlePreview} type="button">Preview Campaign</button>
          <button className="btn primary" type="submit">Submit Campaign</button>
        </div>
      </form>
    </div>
  )
}