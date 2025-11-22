import { ImageBackground } from 'expo-image'
import { Modal, Pressable } from 'react-native'

import { Box } from '../Box/Box'
import { IconButton } from '../IconButton/IconButton'

interface ImageModalViewerProps {
  author?: string
  height: number
  visible: boolean
  imageUrl: string
  onSave?: () => void
  onDelete?: () => void
  onClose: () => void
}

export function ImageModalViewer({
  visible,
  imageUrl,
  height = 320,
  onSave,
  onDelete,
  onClose
}: ImageModalViewerProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.65)',
          justifyContent: 'center',
          paddingHorizontal: 16
        }}
        onPress={onClose}
      >
        <ImageBackground
          source={{ uri: imageUrl }}
          style={{
            width: '100%',
            height
          }}
          imageStyle={{
            borderRadius: 12
          }}
          contentFit="cover"
        >
          <Box
            flex={1}
            paddingHorizontal="s12"
            paddingVertical="s16"
            justifyContent="space-between"
            flexDirection="row"
          >
            <Box
              opacity={0.9}
              alignItems="center"
              justifyContent="center"
              flex={1}
            >
              <IconButton
                border
                size={45}
                icon={(!!onSave && 'save-alt') || 'delete'}
                onPress={() => {
                  if (onSave) {
                    onSave()
                  }
                  if (onDelete) {
                    onDelete()
                  }
                  onClose()
                }}
              />
            </Box>
            <Box opacity={0.9}>
              <IconButton icon="close" onPress={onClose} />
            </Box>
          </Box>
        </ImageBackground>
      </Pressable>
    </Modal>
  )
}
