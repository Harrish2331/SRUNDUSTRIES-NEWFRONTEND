/**
 * Central API utility — handles base URL for both local dev and production.
 *
 * - In local dev:  VITE_API_URL is empty → Vite proxy forwards /api to localhost:5000
 * - In production: VITE_API_URL = "https://your-backend.onrender.com" (set in Vercel dashboard)
 */

const BASE_URL = import.meta.env.VITE_API_URL || ''

/**
 * Build a full API endpoint URL.
 * @param {string} path - e.g. '/api/projects'
 * @returns {string}
 */
export const apiUrl = (path) => `${BASE_URL}${path}`

/**
 * Build a full URL for an uploaded file (image, etc.)
 * @param {string} path - e.g. '/uploads/filename.jpg'
 * @returns {string}
 */
export const uploadsUrl = (path) => `${BASE_URL}${path}`

/**
 * Shared fetch wrapper with JSON headers.
 * @param {string} path - API path e.g. '/api/projects'
 * @param {RequestInit} options - fetch options
 */
export const apiFetch = (path, options = {}) => {
  return fetch(apiUrl(path), options)
}
