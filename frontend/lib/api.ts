/**
 * API client configuration and utilities
 */
import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// API endpoints
export const endpoints = {
  registerFace: '/api/register-face',
  uploadContent: '/api/upload-content',
  consentRequests: '/api/consent-requests',
  approveConsent: '/api/approve-consent',
  rejectConsent: '/api/reject-consent',
  verifyStatus: (contentId: string) => `/api/verify-status/${contentId}`,
  downloadContent: (contentId: string) => `/api/download-content/${contentId}`,
  validateToken: (token: string) => `/api/validate-token/${token}`,
}

