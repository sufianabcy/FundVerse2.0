import React from 'react'

export default function FloatingToggle() {
  const onClick = () => {
    const hash = window.location.hash.replace('#', '') || '/'
    if (hash === '/admin') window.location.hash = '/login'
    else window.location.hash = '/admin'
  }

  return (
    <button className="floating-toggle" onClick={onClick} aria-label="Toggle admin">
      ⚙
    </button>
  )
}