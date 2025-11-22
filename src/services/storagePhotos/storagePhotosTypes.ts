import { PhotoData } from '@domain'

export interface StoragePhotosService {
  isLoading: boolean
  photosData: PhotoData[] | []
  savePhotoData: (dataPhotos: PhotoData) => Promise<void>
  removePhotoSaved: (idPhoto: string) => Promise<void>
}
