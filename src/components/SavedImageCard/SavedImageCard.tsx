import { useState } from 'react'
import { TouchableOpacity } from 'react-native'
import { Image } from 'expo-image'

import { PhotoData } from '@domain'
import { useStoragePhotos } from '@services'
import { Box } from '../Box/Box'
import { ImageModalViewer } from '../ImageModalViewer/ImageModalViewer'

interface SavedImageCardProps {
  imageData: PhotoData
}

export function SavedImageCard({ imageData }: SavedImageCardProps) {
  const { removePhotoSaved } = useStoragePhotos()
  const [isViewerOpen, setIsViewerOpen] = useState(false)

  function removePhoto(id: string) {
    removePhotoSaved(id)
  }

  return (
    <>
      <TouchableOpacity
        style={{ flex: 1 }}
        onPress={() => setIsViewerOpen(true)}
      >
        <Box
          flex={1}
          justifyContent="center"
          alignItems="center"
          margin="s4"
          height="auto"
          backgroundColor="greenLight"
        >
          <Image
            source={imageData.downloadUrl}
            contentFit="cover"
            style={{ width: '100%', height: 100 }}
          />
        </Box>
      </TouchableOpacity>

      <ImageModalViewer
        author={imageData.author!}
        onDelete={() => removePhoto(imageData.id!)}
        height={320}
        onClose={() => setIsViewerOpen(false)}
        visible={isViewerOpen}
        imageUrl={imageData.downloadUrl}
      />
    </>
  )
}
