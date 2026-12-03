import MuiButton from "@mui/material/Button"
import { styled } from "@mui/material/styles"

import PropTypes from "prop-types"

// Padding values are multipliers of theme.spacing, not pixels.
const sizeStyles = {
  small: { typography: "buttonSmall", padding: [1, 2] },
  medium: { typography: "button", padding: [1.5, 2.5] },
  large: { typography: "body1", padding: [1.5, 3] },
}

function getSizeStyles(theme, size) {
  const { typography, padding } = sizeStyles[size]
  let textStyle = theme.typography[typography]

  // The custom small variant inherits the standard button font family.
  if (size === "small") {
    textStyle = { ...theme.typography.button, ...textStyle }
  }

  return { ...textStyle, padding: theme.spacing(...padding) }
}

function getVariantStyles(palette, variant, color) {
  if (variant === "contained") {
    return {
      border: "1px solid transparent",
      "&:hover": { backgroundColor: palette[color].dark },
    }
  }

  return {
    color: palette.text.primary,
    borderColor: palette.borderStrong ?? palette.divider,
    "&:hover": {
      backgroundColor: palette.primary.main,
      color: palette.primary.contrastText,
      borderColor: "transparent",
    },
  }
}

const StyledButton = styled(MuiButton, {
  name: "SomButton",
  slot: "Root",
})(({ theme, size, variant, color }) => {
  const { palette, shape } = theme
  const focusColor = palette.focusRing ?? palette.text.primary

  return {
    ...getSizeStyles(theme, size),
    ...getVariantStyles(palette, variant, color),
    minWidth: 0,
    borderRadius: shape.buttonBorderRadius ?? shape.borderRadius,
    textTransform: "none",
    "&::first-letter": { textTransform: "uppercase" },
    "&:focus-visible": {
      outline: `2px solid ${focusColor}`,
      outlineOffset: "2px",
    },
  }
})

/**
 * Som Energia button styled from the active MUI theme.
 * SomEnergiaTheme provides the default styles from design tokens.
 */
function SomButton({
  primary = false,
  danger = false,
  size = "medium",
  label,
  ...props
}) {
  const filled = primary || danger
  const palette = danger ? "error" : "primary"

  return (
    <StyledButton
      type="button"
      variant={filled ? "contained" : "outlined"}
      color={palette}
      size={size}
      disableElevation
      {...props}>
      {label}
    </StyledButton>
  )
}

SomButton.propTypes = {
  /**
   * Is this the principal call to action on the page?
   */
  primary: PropTypes.bool,
  /**
   * Is this a destructive action? It takes precedence over primary.
   */
  danger: PropTypes.bool,
  /**
   * How large should the button be?
   */
  size: PropTypes.oneOf(["small", "medium", "large"]),
  /**
   * Button contents
   */
  label: PropTypes.string.isRequired,
  /**
   * Optional click handler
   */
  onClick: PropTypes.func,
  /**
   * Disables the button
   */
  disabled: PropTypes.bool,
}

export default SomButton
