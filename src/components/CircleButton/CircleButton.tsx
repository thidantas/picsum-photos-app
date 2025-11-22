import { ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'

import { useAppTheme } from 'src/hooks'
import { Box } from '../Box/Box'

type Props = {
  disabled?: boolean
  onPress: () => void
}

export function CircleButton({ onPress, disabled }: Props) {
  const { colors } = useAppTheme()

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={disabled && styles.button}
    >
      <Box style={styles.circleButtonContainer}>
        <Box style={styles.circleButton}>
          {disabled ? (
            <ActivityIndicator color={colors.charcoalGrey} />
          ) : (
            <MaterialIcons name="add" size={38} color={colors.mainBackground} />
          )}
        </Box>
      </Box>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  circleButtonContainer: {
    width: 84,
    height: 84,
    marginHorizontal: 60,
    borderWidth: 4,
    borderColor: '#ffd33d',
    borderRadius: 42,
    padding: 3
  },
  circleButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 42,
    backgroundColor: '#fff'
  },
  button: {
    opacity: 0.6
  }
})
