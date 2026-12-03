import { getContrastRatio } from "@mui/material/styles"

import tokens from "@somenergia/design-tokens"

import SomEnergiaTheme from "."

describe("SomEnergiaTheme built from tokens", () => {
  test("follows the somenergia.coop light palette", () => {
    const { palette, typography } = SomEnergiaTheme(false)

    expect(typography.fontFamily).toMatch(/^Outfit, /)
    expect(palette.mode).toBe("light")
    expect(palette.primary.main).toBe(tokens.color.light.primary)
    expect(palette.primary.dark).toBe(tokens.color.light.primaryHover)
    expect(palette.primary.contrastText).toBe(tokens.color.light.onPrimary)
    expect(palette.accent.main).toBe("#97d700")
    expect(palette.text.primary).toBe("#0b2e34")
    expect(palette.background.default).toBe("#f0f3ec")
    expect(palette.background.paper).toBe("#ffffff")
    expect(palette.divider).toBe("#ced5d0")
    expect(palette.chartlines).toEqual(tokens.color.light.chart)
    expect(palette.borderStrong).toBe(tokens.color.light.borderStrong)
    expect(palette.focusRing).toBe(tokens.color.light.focusRing)
  })

  test("merges consumer options before building the theme without changing defaults", () => {
    const theme = SomEnergiaTheme(false, {
      typography: { fontFamily: "Arial, sans-serif" },
      spacing: 10,
      palette: { chartlines: { production: "#123456" } },
    })

    expect(theme.typography.body1.fontFamily).toBe("Arial, sans-serif")
    expect(theme.typography.button.fontFamily).toBe("Arial, sans-serif")
    expect(theme.spacing(2)).toBe("20px")
    expect(theme.palette.chartlines.production).toBe("#123456")
    expect(theme.palette.chartlines.grid).toBe(tokens.color.light.chart.grid)
    expect(SomEnergiaTheme(false).palette.chartlines).toEqual(
      tokens.color.light.chart,
    )
  })

  test("follows the somenergia.coop dark palette", () => {
    const { palette } = SomEnergiaTheme(true)

    expect(palette.mode).toBe("dark")
    expect(palette.primary.main).toBe("#cdff80")
    expect(palette.text.primary).toBe("#f0f3ec")
    expect(palette.background.default).toBe("#061c20")
    expect(palette.background.paper).toBe("#0b2e34")
  })

  test.each([false, true])(
    "keeps text readable on backgrounds (dark mode: %s)",
    (isDarkMode) => {
      const { palette } = SomEnergiaTheme(isDarkMode)

      for (const background of Object.values(palette.background)) {
        expect(
          getContrastRatio(palette.text.primary, background),
        ).toBeGreaterThanOrEqual(4.5)
        expect(
          getContrastRatio(palette.text.secondary, background),
        ).toBeGreaterThanOrEqual(4.5)
      }
      expect(
        getContrastRatio(palette.primary.contrastText, palette.primary.main),
      ).toBeGreaterThanOrEqual(4.5)
    },
  )
})
