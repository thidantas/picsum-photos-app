import { createTheme } from '@shopify/restyle'

const palette = {
  purpleLight: '#8C6FF7',
  purplePrimary: '#5A31F4',
  purpleDark: '#3F22AB',

  greenLight: '#56DCBA',
  greenPrimary: '#0ECD9D',
  greenDark: '#0A906E',

  yellowLight: '#FFDA1F',
  yellowPrimary: '#FBB323',
  yellowDark: '#F68F28',

  gray: '#757575',
  charcoalGrey: '#302E2D',
  stoneGrey: '#5C5C5C',

  black: '#0B0B0B',
  white: '#F0F2F3'
}

export const theme = createTheme({
  colors: {
    mainBackground: palette.charcoalGrey,

    text: palette.white,
    ...palette
  },

  spacing: {
    s4: 4,
    s8: 8,
    s10: 10,
    s12: 12,
    s14: 14,
    s16: 16,
    s20: 20,
    s24: 24
  },

  borderRadii: {
    s8: 8,
    s12: 12,
    s16: 16
  },

  textVariants: {
    defaults: {
      color: 'text'
    }
  }
})

export type Theme = typeof theme
