import { createTheme } from "@shopify/restyle";

const palette = {
  purpleLight: "#8C6FF7",
  purplePrimary: "#5A31F4",
  purpleDark: "#3F22AB",

  greenLight: "#56DCBA",
  greenPrimary: "#0ECD9D",
  greenDark: "#0A906E",
  greyLight: "#e0eceb",
  greyDark: "#b4bcbc",

  black: "#0B0B0B",
  white: "#F0F2F3",
  transparent: "#FFFFFF00",
};

const theme = createTheme({
  colors: {
    mainBackground: palette.white,
    cardPrimaryBackground: palette.purplePrimary,
    textPrimary: palette.greenDark,
    textSecondary: palette.greyLight,
    ...palette,
  },

  spacing: {
    s2: 2,
    s4: 4,
    s8: 8,
    s10: 10,
    s12: 12,
    s14: 14,
    s16: 16,
    s20: 20,
    s24: 24,
    s32: 32,
    s40: 40,
    s48: 48,
    s56: 56,
  },
  textVariants: {
    header: {
      fontSize: 24,
      lineHeight: 26,
      fontFamily: "PoppinsBold",
    },
    body: {
      fontSize: 16,
      lineHeight: 18,
    },
    text12: {
      fontSize: 12,
      lineHeight: 14,
    },
    defaults: {
      color: "textPrimary",
      fontFamily: "PoppinsRegular",
      fontSize: 16,
      lineHeight: 18,
    },
    title28: {
      fontSize: 28,
      lineHeight: 30,
      fontFamily: "PoppinsSemiBold",
    },
    title22: {
      fontSize: 22,
      lineHeight: 24,
      fontFamily: "PoppinsSemiBold",
    },
  },
  borderRadii: {
    default: 16,
    rounded: 500,
  },

  boxShadows: {
    glow: "3px 3px 10px 3px #0a906f40",
  },
});

export type Theme = typeof theme;

export type ThemeColors = keyof Theme["colors"];

export default theme;
