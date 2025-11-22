import { useContext } from 'react'
import { StoragePhotosContext } from './Providers/StoragePhotosProvider'

export function useStoragePhotosContext() {
  const context = useContext(StoragePhotosContext)

  if (!context) {
    throw new Error('StoragePhotos ')
  }

  return context
}
