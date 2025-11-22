import { createContext, useEffect, useState } from 'react'
import { Alert } from 'react-native'

import { PhotoData } from '@domain'
import { StoragePhotosService } from '../storagePhotosTypes'
import { storagePhotos } from '../storagePhotos'

export const StoragePhotosContext = createContext<StoragePhotosService>({
  isLoading: true,
  photosData: [],
  savePhotoData: async () => {},
  removePhotoSaved: async () => {}
})

export function StoragePhotosProvider({
  children
}: React.PropsWithChildren<{}>) {
  const [photos, setPhotos] = useState<PhotoData[] | []>([])

  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    startStoragePhotos()
  }, [])

  async function startStoragePhotos() {
    try {
      const storageData = await storagePhotos.getDataPhotos()

      if (storageData) {
        setPhotos(storageData)
      }
    } catch (error) {
      console.error('Error loading photos:', error)
    } finally {
      setIsLoading(false)
    }
  }

  async function savePhotos(photoData: PhotoData): Promise<void> {
    try {
      setIsLoading(true)
      await storagePhotos.saveDataPhotos(photoData)

      setPhotos(oldState => {
        const photoDataExist = oldState.some(photo => photo.id === photoData.id)
        return photoDataExist ? oldState : [...oldState, photoData]
      })
    } catch (err) {
      Alert.alert('Error saving photo:', String(err))
    } finally {
      setIsLoading(false)
    }
  }

  async function removePhoto(photoId: string): Promise<void> {
    try {
      setIsLoading(true)
      await storagePhotos.removeDataPhoto(photoId)

      const newStorageData = await storagePhotos.getDataPhotos()
      setPhotos(newStorageData)
    } catch (err) {
      Alert.alert('Error removing photos:', String(err))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <StoragePhotosContext.Provider
      value={{
        isLoading,
        photosData: photos,
        savePhotoData: savePhotos,
        removePhotoSaved: removePhoto
      }}
    >
      {children}
    </StoragePhotosContext.Provider>
  )
}
