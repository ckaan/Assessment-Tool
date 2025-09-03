// ui/dashboard/src/api/assessments.js

// at the top, read from REACT_APP_API_BASE (or default to empty string)
const API_BASE = process.env.REACT_APP_API_BASE || ''

export async function fetchTakers() {
  const res = await fetch(`${API_BASE}/api/takers/`)
  if (!res.ok) throw new Error(res.statusText)
  return res.json()
}

export async function fetchResults(id) {
  const res = await fetch(`${API_BASE}/api/results/${id}/`)
  if (!res.ok) throw new Error(res.statusText)
  return res.json()
}

export function exportCsv(coords) {
  const rows = Object.entries(coords).map(
    ([cat, { x, y }]) => [cat, x, y].join(',')
  )
  const blob = new Blob([['category,x,y'], ...rows].join('\n'), { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = 'coords.csv'; a.click()
  URL.revokeObjectURL(url)
}
