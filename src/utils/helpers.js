let counter = 0

export function processData(text) {
  const id = generateId()
  return {
    id,
    text,
    status: false,
    createdAt: Date.now()
  }
}

function generateId() {
  counter += 1
  return `item-${counter}-${Date.now()}`
}

export function transform(item) {
  return {
    ...item,
    status: !item.status,
    meta: item.status ? null : formatTime(item.createdAt)
  }
}

function formatTime(timestamp) {
  const now = Date.now()
  const diff = now - timestamp
  const minutes = Math.floor(diff / 60000)
  
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

