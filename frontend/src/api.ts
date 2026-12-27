import type { AnalysisResult } from './types'
const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000'

export async function analyzeImage(file: File): Promise<AnalysisResult> {
  const body = new FormData()
  body.append('file', file)
  const response = await fetch(`${API_URL}/api/v1/analyze`, { method: 'POST', body })
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}))
    throw new Error(payload.detail ?? `Erreur API (${response.status})`)
  }
  return response.json()
}
