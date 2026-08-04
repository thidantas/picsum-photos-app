import { useCallback, useEffect, useState } from 'react'

import { photoService } from '../photoService'
import { PhotoData } from '../photoTypes'

export function usePhotoList() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<boolean | null>(false)
  const [photoList, setPhotoList] = useState<PhotoData[]>([])
  const [page, setPage] = useState(1)

  async function fetchInitialData() {
    try {
      setError(null)
      setLoading(true)
      setPage(1)
      const { data } = await photoService.getList(1)
      setPhotoList(data)
    } catch (err) {
      console.log('ERROR', err)
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  const nextPage = useCallback(() => {
    setPage(oldPage => oldPage + 1)
  }, [])

  const fetchNextPage = useCallback(async () => {
    if (loading) return

    try {
      setLoading(true)
      setError(null)

      const { data } = await photoService.getList(page)

      nextPage()

      setPhotoList(() => {
        const newData = data.filter(newItem => {
          return !photoList.some(photo => photo.id === newItem.id)
        })
        return photoList
          .concat(newData)
          .sort((a, b) => Number(a.id) - Number(b.id))
      })
    } catch (err) {
      console.log('ERROR', err)
      setError(true)
      setPage(1)
    } finally {
      setLoading(false)
    }
  }, [page, photoList, loading, nextPage])

  useEffect(() => {
    fetchInitialData()
  }, [])

  return {
    loading,
    error,
    photoList,
    refresh: fetchInitialData,
    fetchNextPage
  }
}
