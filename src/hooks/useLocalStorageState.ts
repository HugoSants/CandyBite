import { useEffect, useState } from 'react'
import { readLocalStorage, writeLocalStorage } from '../utils/storage'

export const useLocalStorageState = <T>(key: string, initialValue: T) => {
  const [value, setValue] = useState<T>(() => readLocalStorage<T>(key, initialValue))

  useEffect(() => {
    writeLocalStorage(key, value)
  }, [key, value])

  return [value, setValue] as const
}
