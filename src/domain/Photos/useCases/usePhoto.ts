import { useEffect, useState } from 'react'
import { photoService } from '../photoService'
import { PhotoData } from '../photoTypes'
import { usePhotoInfoZustand } from 'src/services/photoInfo'

export function usePhoto() {
  const { setPhotoId } = usePhotoInfoZustand()

  const [randomPhoto, setRandomPhoto] = useState<PhotoData>({
    downloadUrl: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<unknown>(null)

  async function handleFetchPhoto() {
    if (loading) return
    try {
      setLoading(true)
      const randomPhoto = await photoService.getPhoto()

      setRandomPhoto(randomPhoto)
      setPhotoId(randomPhoto.downloadUrl)
    } catch (err) {
      setError(`Error: ${err}`)
      console.log('ERROR', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    handleFetchPhoto()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return {
    randomPhoto,
    loading,
    error,
    fetchPhoto: handleFetchPhoto
  }
}
