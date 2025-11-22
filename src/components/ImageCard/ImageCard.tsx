import { ImageBackground } from 'expo-image'
import { useMemo, useState } from 'react'

import { useStoragePhotos } from '@services'
import { PhotoData } from '@domain'
import { Box } from '../Box/Box'
import { Text } from '../Text/Text'
import { IconButton } from '../IconButton/IconButton'
import { Alert, Pressable } from 'react-native'
import { ImageModalViewer } from '../ImageModalViewer/ImageModalViewer'

interface ImageCardProps {
  imagePreview: PhotoData
}

export function ImageCard({ imagePreview }: ImageCardProps) {
  const { photosData, savePhotoData } = useStoragePhotos()
  const [isViewerOpen, setIsViewerOpen] = useState(false)

  const photoAlreadySaved = useMemo(() => {
    return photosData.some((photo: PhotoData) => photo.id === imagePreview.id)
  }, [photosData, imagePreview.id])

  async function savePhoto() {
    await savePhotoData(imagePreview)
    Alert.alert('Foto salva com sucesso!')
  }

  return (
    <>
      <Pressable
        onPress={
          photoAlreadySaved
            ? () =>
                Alert.alert(
                  'A foto já se encontra salva na galeria do aplicativo!'
                )
            : () => setIsViewerOpen(true)
        }
      >
        <ImageBackground
          source={imagePreview.downloadUrl}
          style={{
            width: '100%',
            height: 320
          }}
          imageStyle={[
            { borderRadius: 12 },
            { opacity: photoAlreadySaved ? 0.5 : 1 }
          ]}
          contentFit="cover"
        >
          <Box
            flex={1}
            paddingHorizontal="s12"
            paddingVertical="s16"
            justifyContent="space-between"
          >
            <Box alignSelf="flex-end" opacity={0.9}>
              <IconButton
                icon="save-alt"
                onPress={savePhoto}
                disabled={photoAlreadySaved}
              />
            </Box>
            <Box
              alignSelf="flex-start"
              minWidth={'40%'}
              backgroundColor="yellowPrimary"
              borderRadius="s16"
              padding="s8"
              opacity={photoAlreadySaved ? 0.8 : 0.95}
            >
              <Text fontSize={16} color="white" fontWeight={500}>
                Autor:
              </Text>
              <Text fontSize={18} color="white" fontWeight={700}>
                {imagePreview.author}
              </Text>
            </Box>
          </Box>
        </ImageBackground>
      </Pressable>

      <ImageModalViewer
        visible={isViewerOpen}
        onClose={() => setIsViewerOpen(false)}
        imageUrl={imagePreview.downloadUrl}
        author={imagePreview.author!}
        onSave={savePhoto}
        height={380}
      />
    </>
  )
}
