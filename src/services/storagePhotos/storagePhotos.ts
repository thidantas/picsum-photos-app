import { PhotoData } from '@domain'
import { storage } from '../storage/storage'

const DATA_PHOTOS_KEY = '@DataPhotos'

async function saveDataPhotos(newPhoto: PhotoData): Promise<void> {
  const currentData = (await storage.getItem(DATA_PHOTOS_KEY)) as
    | PhotoData[]
    | []

  const savedPhotos = currentData ? currentData : []

  const photoExists = savedPhotos.some(
    (photo: PhotoData) => photo.id === newPhoto.id
  )

  if (photoExists) {
    console.log('This photo has already been saved.')
  }

  const updatePhotos = [...savedPhotos, newPhoto]

  await storage.setItem(DATA_PHOTOS_KEY, updatePhotos)
}

async function getDataPhotos(): Promise<PhotoData[]> {
  const dataPhotos = await storage.getItem<PhotoData[]>(DATA_PHOTOS_KEY)
  return dataPhotos || []
}

async function removeDataPhoto(id: string | number): Promise<void> {
  const currentData = await storage.getItem<PhotoData[]>(DATA_PHOTOS_KEY)
  const savedPhotos = currentData || []

  const updatedPhotos = savedPhotos.filter(photo => photo.id !== id)

  await storage.setItem(DATA_PHOTOS_KEY, updatedPhotos)
}

export const storagePhotos = {
  saveDataPhotos,
  getDataPhotos,
  removeDataPhoto
}
