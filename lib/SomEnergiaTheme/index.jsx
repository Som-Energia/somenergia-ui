import { createTheme, responsiveFontSizes } from "@mui/material"
import { deepmerge } from "@mui/utils"

import tokens from "@somenergia/design-tokens"

// TODO: This list must be updated if standard MUI typographies change
const standardTypographies = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "subtitle1",
  "subtitle2",
  "body1",
  "body2",
  "caption",
  "button",
  "overline",
]

const customTypographies = ["pagetitle", "pagesubtitle", "homeButtons"]

// Use the status surface/text pairs instead of MUI's derived alert colors.
// Read the active theme so consumer overrides also apply to alerts.
const alertVariants = ["error", "warning", "success", "info"].map(
  (severity) => ({
    props: { variant: "standard", severity },
    style: ({ theme }) => {
      const status = theme.palette[severity]

      return {
        backgroundColor: status.light,
        color: status.dark,
        "& .MuiAlert-icon": { color: status.main },
      }
    },
  }),
)

export default function SomEnergiaTheme(isDarkMode, overrides = {}) {
  const color = isDarkMode ? tokens.color.dark : tokens.color.light
  const { text } = tokens

  const defaults = {
    spacing: parseFloat(tokens.space[2]) * 16,
    components: {
      MuiAlert: {
        styleOverrides: { root: { variants: alertVariants } },
      },
    },
    shape: {
      // MUI multiplies borderRadius as a number of px
      borderRadius: parseFloat(tokens.radius.sm) * 16,
      buttonBorderRadius: tokens.radius.xl,
    },
    typography: {
      fontFamily: tokens.font.family,
      fontWeightRegular: tokens.font.weight.regular,
      fontWeightMedium: tokens.font.weight.medium,
      fontWeightBold: tokens.font.weight.bold,
      // Figma text styles from @somenergia/design-tokens
      h1: text.h1,
      h2: text.h2,
      h3: text.h3,
      h4: text.h4,
      h5: { ...text.h4, fontWeight: tokens.font.weight.medium },
      h6: text.label,
      subtitle1: text.label,
      subtitle2: { ...text.bodyS, fontWeight: tokens.font.weight.medium },
      body1: text.bodyM,
      body2: text.bodyS,
      caption: text.bodyXs,
      button: text.buttonM,
      buttonSmall: text.buttonS,
      // Custom variant for home page paragraphs
      homeButtons: {
        fontSize: 22,
        fontWeight: 600,
        lineHeight: 1,
      },
      pagetitle: {
        fontSize: 20,
        fontWeight: 400,
        lineHeight: 1,
      },
      pagesubtitle: {
        fontSize: 20,
        //fontWeight: 800, // from style guide
        fontWeight: 700,
        lineHeight: 1,
      },
    },
    palette: {
      mode: isDarkMode ? "dark" : "light",
      //contrastThreshold: 0.2, // From webforms-ui
      contrastThreshold: 4.5, // Recommended by WCAG 2.1 Rule 1.4.3
      tonalOffset: 0.2,
      background: {
        default: color.background,
        paper: color.surface,
      },
      divider: color.border,
      borderStrong: color.borderStrong,
      focusRing: color.focusRing,
      text: {
        primary: color.text,
        secondary: color.textMuted,
        caption: color.textCaption,
      },
      error: {
        main: color.danger,
        light: color.dangerSurface,
        dark: color.dangerText,
      },
      warning: {
        main: color.warning,
        light: color.warningSurface,
        dark: color.warningText,
      },
      success: {
        main: color.success,
        light: color.successSurface,
        dark: color.successText,
      },
      info: {
        main: color.info,
        light: color.infoSurface,
        dark: color.infoText,
      },
      primary: {
        main: color.primary,
        contrastText: color.onPrimary,
        dark: color.primaryHover,
      },
      secondary: {
        main: color.secondary,
      },
      accent: {
        main: color.accent,
      },
      pagetitle: {
        main: color.pageTitle,
      },
      table: {
        titleColor: color.table.title,
        contentLight: color.table.contentLight,
        contentDark: color.table.contentDark,
        line: color.table.line,
      },
      chartlines: { ...color.chart },
    },
  }

  // Merge options before MUI calculates typography, spacing and palette values.
  const options = deepmerge(defaults, overrides)
  const theme = createTheme(options)

  return responsiveFontSizes(theme, {
    variants: standardTypographies.concat(customTypographies),
  })
}
