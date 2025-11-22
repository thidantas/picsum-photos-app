import { useMemo } from 'react'
import { Alert } from 'react-native'

import {
  Box,
  Text,
  Screen,
  IconButton,
  ImageViewer,
  CircleButton
} from '@components'
import { useStoragePhotos } from '@services'
import { PhotoData, usePhoto, usePhotoInfo } from '@domain'

export default function HomeScreen() {
  const { savePhotoData, photosData } = useStoragePhotos()

  const { randomPhoto, loading, fetchPhoto } = usePhoto()
  const { photoInfoData } = usePhotoInfo()

  const photoAlreadySaved = useMemo(() => {
    return photosData.some((photo: PhotoData) => photo.id === photoInfoData.id)
  }, [photosData, photoInfoData.id])

  function saveSelectedPhoto() {
    savePhotoData({
      ...photoInfoData
    })
    Alert.alert('Foto salva com sucesso!')
  }

  return (
    <Screen>
      <Box flex={1} alignItems="center" justifyContent="center" gap="s8">
        <Text>Escolher Imagem</Text>
        <ImageViewer
          styles={{ marginBottom: 30 }}
          imageUrl={randomPhoto.downloadUrl}
        />
        <Box
          alignItems="center"
          justifyContent="center"
          flexDirection="row"
          width={'100%'}
        >
          <IconButton icon="refresh" label="Refresh" onPress={() => {}} />
          <CircleButton onPress={fetchPhoto} disabled={loading} />
          <IconButton
            icon="save-alt"
            label="Save"
            disabled={photoAlreadySaved}
            onPress={saveSelectedPhoto}
          />
        </Box>
      </Box>
    </Screen>
  )
}
