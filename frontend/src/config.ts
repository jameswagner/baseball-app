/**
 * Application configuration
 * Environment variables are accessed via Vite's import.meta.env
 * Variables prefixed with VITE_ are exposed to the client
 */

export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
} as const;

