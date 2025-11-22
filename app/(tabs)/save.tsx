import { useRef } from 'react'
import { FlatList, ListRenderItemInfo } from 'react-native'

import { Box, SavedImageCard, Screen, Text } from '@components'
import { useSafeArea } from '@hooks'
import { useStoragePhotos } from '@services'
import { PhotoData } from '@domain'

export default function SavedPhotosScreen() {
  const { top } = useSafeArea()

  const flatListRef = useRef(null)

  const { photosData } = useStoragePhotos()

  function renderItem({ item }: ListRenderItemInfo<PhotoData>) {
    return <SavedImageCard imageData={item} />
  }

  return (
    <Screen>
      <FlatList
        ref={flatListRef}
        data={photosData}
        keyExtractor={item => item.id!}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          gap: 12,
          paddingTop: top,
          flexGrow: 1
        }}
        numColumns={2}
        ListEmptyComponent={
          <Box alignItems="center" flex={1} justifyContent="center">
            <Text fontSize={24}>A lista está vazia!</Text>
          </Box>
        }
      />
    </Screen>
  )
}
