import { create } from 'zustand'

import { extractIdFromUrl } from '@utils'

import { PhotoInfoService } from './photoInfoTypes'

const usePhotoInfoStore = create<PhotoInfoService>(set => ({
  photoId: '',
  setPhotoId: url => {
    const id = extractIdFromUrl(url)
    set({ photoId: id })
  }
}))

export function usePhotoInfoZustand(): PhotoInfoService {
  const photoId = usePhotoInfoStore(state => state.photoId)
  const setPhotoId = usePhotoInfoStore(state => state.setPhotoId)

  return {
    photoId,
    setPhotoId
  }
}
