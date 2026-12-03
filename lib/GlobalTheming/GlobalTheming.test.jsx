import React from "react"

import Alert from "@mui/material/Alert"

import { act, render, screen } from "@testing-library/react"

import SomEnergiaTheme from "../SomEnergiaTheme"
import SummaryDisplay from "../SummaryDisplay"
import GlobalTheming, { ColorModeContext } from "."

function ColorModeSetter({ onReady }) {
  onReady(React.useContext(ColorModeContext))
  return null
}

describe("GlobalTheming", () => {
  beforeEach(() => {
    localStorage.clear()
    delete document.documentElement.dataset.theme
  })

  test("applies custom themes to charts and alerts across color modes", () => {
    let colorMode
    const customTheme = (dark) =>
      SomEnergiaTheme(dark, {
        palette: {
          chartlines: { production: dark ? "#abcdef" : "#123456" },
          error: { main: "#990000", light: "#ffdddd", dark: "#660000" },
        },
      })
    render(
      <GlobalTheming customTheme={customTheme}>
        <ColorModeSetter onReady={(context) => (colorMode = context)} />
        <SummaryDisplay value={42} title="Production" />
        <Alert severity="error">Error</Alert>
      </GlobalTheming>,
    )

    expect(screen.getByText("42").parentElement).toHaveStyle({
      color: "#123456",
    })
    expect(screen.getByRole("alert")).toHaveStyle({
      backgroundColor: "#ffdddd",
      color: "#660000",
    })
    act(() => colorMode.set("dark"))
    expect(screen.getByText("42").parentElement).toHaveStyle({
      color: "#abcdef",
    })
  })

  test("sets data-theme on <html> following the selected color mode", () => {
    let colorMode
    render(
      <GlobalTheming>
        <ColorModeSetter onReady={(context) => (colorMode = context)} />
      </GlobalTheming>,
    )

    expect(document.documentElement.dataset.theme).toBe("light")

    act(() => colorMode.set("dark"))
    expect(document.documentElement.dataset.theme).toBe("dark")

    act(() => colorMode.set("light"))
    expect(document.documentElement.dataset.theme).toBe("light")
  })
})
