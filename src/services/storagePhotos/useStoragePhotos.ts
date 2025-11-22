import { StoragePhotosService } from './storagePhotosTypes'
import { useStoragePhotosContext } from './useStoragePhotosContext'

export function useStoragePhotos(): StoragePhotosService {
  return useStoragePhotosContext()
}
