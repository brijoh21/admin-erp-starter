const SESSION_TIMEOUT = 15 * 60 * 1000 // 15 minutes in milliseconds
const LAST_ACTIVITY_KEY = 'lastActivityTime'

export const setupSessionTimeout = () => {
  // Update last activity time
  const updateLastActivity = () => {
    localStorage.setItem(LAST_ACTIVITY_KEY, Date.now().toString())
  }

  // Check if session has timed out
  const checkSessionTimeout = () => {
    const lastActivity = localStorage.getItem(LAST_ACTIVITY_KEY)
    if (!lastActivity) return true

    const timeSinceLastActivity = Date.now() - parseInt(lastActivity)
    return timeSinceLastActivity > SESSION_TIMEOUT
  }

  // Set up event listeners for user activity
  const events = ['mousedown', 'keydown', 'mousemove', 'touchstart']
  
  // Add event listeners
  events.forEach(event => {
    document.addEventListener(event, updateLastActivity)
  })

  // Initial setup
  updateLastActivity()

  // Return cleanup function and check function
  return {
    checkTimeout: checkSessionTimeout,
    cleanup: () => {
      events.forEach(event => {
        document.removeEventListener(event, updateLastActivity)
      })
    }
  }
} 