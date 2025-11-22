import { useRef } from 'react'
import { FlatList, ListRenderItemInfo, RefreshControl } from 'react-native'
import { useScrollToTop } from '@react-navigation/native'

import { useSafeArea } from '@hooks'
import { PhotoData, usePhotoList } from '@domain'
import { HomeListEmpty, ImageCard, Screen } from '@components'

export default function ImageListScreen() {
  const { top } = useSafeArea()
  const flatListRef = useRef(null)

  const { loading, photoList, error, refresh, fetchNextPage } = usePhotoList()

  useScrollToTop(flatListRef)

  function renderItem({ item }: ListRenderItemInfo<PhotoData>) {
    return <ImageCard imagePreview={item} />
  }

  return (
    <Screen>
      <FlatList
        ref={flatListRef}
        data={photoList}
        keyExtractor={item => item.id!}
        contentContainerStyle={{ gap: 12, paddingTop: top }}
        renderItem={renderItem}
        onEndReached={fetchNextPage}
        onEndReachedThreshold={0.3}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refresh} />
        }
        refreshing={loading}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<HomeListEmpty error={error} loading={loading} />}
      />
    </Screen>
  )
}
