import { Image } from 'expo-image'
import { ImageStyle, StyleProp, StyleSheet } from 'react-native'

interface ImageViewerProps {
  imageUrl: string
  styles?: StyleProp<ImageStyle>
}

export function ImageViewer({ imageUrl, styles }: ImageViewerProps) {
  return (
    <Image
      source={imageUrl}
      style={[$styles.image, styles]}
      contentFit="contain"
    />
  )
}

const $styles = StyleSheet.create({
  image: {
    width: 320,
    height: 320,
    borderRadius: 16
  }
})
