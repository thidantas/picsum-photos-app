import { ActivityIndicator } from 'react-native'

import { Text } from '../Text/Text'
import { Box } from '../Box/Box'

interface HomeEmptyProps {
  loading: boolean
  error: unknown
}

export function HomeListEmpty({ loading, error }: HomeEmptyProps) {
  let component = <Text>Não há publicações no seu feed</Text>

  if (loading) {
    component = <ActivityIndicator />
  }

  if (error) {
    component = (
      <>
        <Text>Não foi possível carregar o feed 😢</Text>
      </>
    )
  }

  return (
    <Box flex={1} justifyContent="center" alignItems="center">
      {component}
    </Box>
  )
}
