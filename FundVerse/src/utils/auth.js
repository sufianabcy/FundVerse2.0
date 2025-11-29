export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('fundverse_user') || 'null')
  } catch {
    return null
  }
}

export function setCurrentUser(user) {
  try {
    localStorage.setItem('fundverse_user', JSON.stringify(user))
  } catch {}
  // notify other listeners (same tab) and other windows (storage event covers other windows)
  window.dispatchEvent(new CustomEvent('fundverse_user_changed', { detail: user }))
}

export function clearCurrentUser() {
  try {
    localStorage.removeItem('fundverse_user')
  } catch {}
  window.dispatchEvent(new CustomEvent('fundverse_user_changed', { detail: null }))
}