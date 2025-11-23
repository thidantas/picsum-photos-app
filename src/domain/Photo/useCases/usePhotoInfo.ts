import { useEffect, useState } from 'react'

import { usePhotoInfoZustand } from '@services'
import { PhotoData } from '../photoTypes'
import { photoService } from '../photoService'

export function usePhotoInfo() {
  const { photoId } = usePhotoInfoZustand()
  const [photoInfoData, setPhotoInfoData] = useState<PhotoData>({
    downloadUrl: ''
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<unknown>(null)

  async function handleFetchPhotoInfo() {
    if (loading) return

    try {
      setLoading(true)
      const infoData = await photoService.getPhotoInfo(photoId!)

      setPhotoInfoData(infoData)
    } catch (err) {
      setError(`Error: ${err}`)
      console.log('ERROR', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (photoId) {
      handleFetchPhotoInfo()
    }
  }, [photoId])

  return {
    photoInfoData
  }
}
