// Base URL from environment variable — set in .env
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

/**
 * Thin wrapper around the browser Fetch API.
 * - Adds Content-Type and Authorization headers automatically.
 * - Parses the JSON response.
 * - Throws an Error with the server's error message on non-2xx status.
 */
export async function apiRequest(path, options = {}, token = null) {
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    // Use the server's error message if present, otherwise a generic one
    throw new Error(data.error || 'Something went wrong. Please try again.');
  }

  return data;
}
