import { PropsWithChildren } from 'react'
import { Box, BoxProps } from '../Box/Box'
import { useSafeArea } from '@hooks'

export function Screen({
  children,
  ...boxProps
}: PropsWithChildren & BoxProps) {
  const { top: paddingTop } = useSafeArea()

  return (
    <Box
      backgroundColor="mainBackground"
      paddingHorizontal="s24"
      {...boxProps}
      flex={1}
      style={{ paddingTop }}
    >
      {children}
    </Box>
  )
}
