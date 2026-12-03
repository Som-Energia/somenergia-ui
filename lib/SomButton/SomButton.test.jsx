import { createTheme, ThemeProvider } from "@mui/material/styles"

import { fireEvent, render, screen } from "@testing-library/react"
import { vi } from "vitest"

import SomEnergiaTheme from "../SomEnergiaTheme"
import SomButton from "."

const renderWithTheme = (ui, theme = SomEnergiaTheme(false)) =>
  render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>)

describe("SomButton component", () => {
  test("renders the label", () => {
    renderWithTheme(<SomButton label="Save" />)

    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument()
  })

  test("calls onClick when clicked", () => {
    const onClick = vi.fn()
    renderWithTheme(<SomButton label="Save" onClick={onClick} />)

    fireEvent.click(screen.getByRole("button", { name: "Save" }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  test("primary uses the contained variant", () => {
    renderWithTheme(<SomButton primary label="Save" />)

    expect(screen.getByRole("button")).toHaveClass("MuiButton-contained")
  })

  test("secondary uses the outlined variant", () => {
    renderWithTheme(<SomButton label="Save" />)

    expect(screen.getByRole("button")).toHaveClass("MuiButton-outlined")
  })

  test("danger uses the error palette", () => {
    renderWithTheme(<SomButton danger label="Delete" />)

    expect(screen.getByRole("button")).toHaveClass("MuiButton-containedError")
  })

  test.each([false, true])("uses consumer theme values (dark: %s)", (dark) => {
    const theme = SomEnergiaTheme(dark, {
      spacing: 10,
      palette: {
        text: { primary: "#123456" },
        borderStrong: "#654321",
        focusRing: "#abcdef",
      },
      shape: { buttonBorderRadius: "6px" },
      typography: { buttonSmall: { fontSize: "19px" } },
    })
    renderWithTheme(<SomButton size="small" label="Save" />, theme)

    expect(screen.getByRole("button")).toHaveStyle({
      color: "#123456",
      borderColor: "#654321",
      borderRadius: "6px",
      fontSize: "19px",
      padding: "10px 20px",
    })
    expect(document.head.textContent).toContain("2px solid #abcdef")
  })

  test("supports global component overrides and local sx", () => {
    const theme = createTheme(SomEnergiaTheme(false), {
      components: {
        SomButton: { styleOverrides: { root: { borderRadius: "9px" } } },
      },
    })
    const { rerender } = renderWithTheme(<SomButton label="Save" />, theme)
    expect(screen.getByRole("button")).toHaveStyle({ borderRadius: "9px" })

    rerender(
      <ThemeProvider theme={theme}>
        <SomButton label="Save" sx={{ borderRadius: "3px" }} />
      </ThemeProvider>,
    )
    expect(screen.getByRole("button")).toHaveStyle({ borderRadius: "3px" })
  })

  test("renders disabled", () => {
    renderWithTheme(<SomButton disabled label="Save" />)

    expect(screen.getByRole("button")).toBeDisabled()
  })
})
