import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { ThemeProvider } from '@shopify/restyle'
import 'react-native-reanimated'

import { theme } from '@theme'
import {
  asyncStorage,
  initializeStorage,
  StoragePhotosProvider
} from '@services'

initializeStorage(asyncStorage)

export default function RootLayout() {
  return (
    <ThemeProvider theme={theme}>
      <StoragePhotosProvider>
        <SafeAreaProvider>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          </Stack>
          <StatusBar style="auto" />
        </SafeAreaProvider>
      </StoragePhotosProvider>
    </ThemeProvider>
  )
}
