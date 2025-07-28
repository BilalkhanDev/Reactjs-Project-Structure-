import { useState } from 'react'

export const useLocalStorage = (key, initialValue) => {
  const getStoredValue = () => {
    try {
      const stored = localStorage.getItem(key)
      try {
        return stored !== null ? JSON.parse(stored) : initialValue
      } catch {
        return stored !== null ? stored : initialValue
      }
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  }

  const [value, setValueState] = useState(getStoredValue)

  const setValue = (newValue) => {
    try {
      const valueToStore = typeof newValue === 'string' ? newValue : JSON.stringify(newValue)
      localStorage.setItem(key, valueToStore)
      setValueState(newValue)
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }

  return [value, setValue]
}
