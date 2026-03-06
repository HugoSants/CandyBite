export const safeJsonParse = <T>(value: string | null): T | null => {
  if (!value) return null
  try {
    return JSON.parse(value) as T
  } catch {
    return null
  }
}

export const readLocalStorage = <T>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback
  const parsed = safeJsonParse<T>(window.localStorage.getItem(key))
  return parsed ?? fallback
}

export const writeLocalStorage = (key: string, value: unknown) => {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(key, JSON.stringify(value))
}
