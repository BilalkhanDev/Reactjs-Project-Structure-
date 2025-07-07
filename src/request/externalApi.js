import axios from 'axios'

const externalBaseURL = import.meta.env.VITE_EXTERNAL_API_URL

const externalApi = axios.create({
  baseURL: externalBaseURL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach external-api-token from localStorage
externalApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('external-api-token')
  if (token) {
    config.headers['external_api-token'] = token
  }
  return config
})

export default externalApi
