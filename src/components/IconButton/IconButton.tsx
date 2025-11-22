import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'

import { useAppTheme } from 'src/hooks'

type Props = {
  icon: keyof typeof MaterialIcons.glyphMap
  label?: string
  border?: boolean
  size?: number
  disabled?: boolean
  onPress: () => void
}

export function IconButton({
  icon,
  label,
  border = false,
  size = 24,
  disabled = false,
  onPress
}: Props) {
  const { colors } = useAppTheme()

  return (
    <TouchableOpacity
      style={[
        styles.iconButton,
        { opacity: disabled ? 0.5 : 1 },
        [
          border && {
            borderColor: colors.white,
            borderWidth: 3,
            borderRadius: 9999,
            padding: 6,
            backgroundColor: colors.black
          }
        ]
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <MaterialIcons name={icon} size={size} color={colors.white} />
      {!!label && <Text style={styles.iconButtonLabel}>{label}</Text>}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  iconButton: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  iconButtonLabel: {
    color: '#fff',
    marginTop: 12
  }
})
