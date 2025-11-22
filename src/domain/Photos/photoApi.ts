import { api } from '@api'
import { PhotoDataAPI } from './photoTypes'

async function getPhoto() {
  const response = await api.get<string>('/1500/1500')
  return response.request.responseURL
}

async function getList({
  page,
  limit
}: {
  page: number
  limit: number
}): Promise<PhotoDataAPI[]> {
  const response = await api.get<PhotoDataAPI[]>(
    `v2/list?page=${page}&limit=${limit}`
  )

  return response.data
}

async function getPhotoInfo(id: string): Promise<PhotoDataAPI> {
  const response = await api.get<PhotoDataAPI>(
    `https://picsum.photos/id/${id}/info`
  )

  return response.data
}

export const photoApi = {
  getPhoto,
  getList,
  getPhotoInfo
}
