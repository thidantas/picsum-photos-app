import { Page } from '@types'

import { photoApi } from './photoApi'
import { PhotoData, PhotoDataAPI } from './photoTypes'

async function getPhoto(): Promise<PhotoData> {
  const photoApiData = await photoApi.getPhoto()

  return {
    downloadUrl: photoApiData
  }
}

async function getList(page: number): Promise<Page<PhotoData>> {
  const photoPageApi = await photoApi.getList({ page, limit: 5 })

  return {
    data: photoPageApi.map((photo: PhotoDataAPI) => ({
      ...photo,
      downloadUrl: photo.download_url
    }))
  }
}

async function getPhotoInfo(id: string): Promise<PhotoData> {
  const photoApiData = await photoApi.getPhotoInfo(id)

  return {
    ...photoApiData,
    downloadUrl: photoApiData.download_url
  }
}

export const photoService = {
  getPhoto,
  getList,
  getPhotoInfo
}
