import { Trans } from "react-i18next"

import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"

import Logo from "@somenergia/brand/logos/logo-mono.svg?react"

import PropTypes from "prop-types"

import { useTranslation } from "../i18n"
import SomButton from "../SomButton"

/**
 * Som Energia page header with the brand logo, an optional title and
 * the session actions. Actions without a handler are not shown.
 */
function SomHeader({ title, user = null, onLogin, onLogout, onCreateAccount }) {
  const { t } = useTranslation()

  return (
    <Box
      component="header"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        py: 2,
        px: 2.5,
        borderBottom: 1,
        borderColor: "divider",
        backgroundColor: "background.paper",
        color: "text.primary",
      }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Logo
          role="img"
          aria-label="Som Energia"
          style={{ display: "block", height: "35px", width: "auto" }}
        />
        {title && (
          <Typography variant="h4" component="h1" sx={{ margin: 0 }}>
            {title}
          </Typography>
        )}
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {user ? (
          <>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", marginRight: 1 }}>
              <Trans
                t={t}
                i18nKey="SOM_HEADER.WELCOME"
                values={{ name: user.name }}
                components={{ b: <b /> }}
              />
            </Typography>
            {onLogout && (
              <SomButton
                size="small"
                onClick={onLogout}
                label={t("SOM_HEADER.LOG_OUT")}
              />
            )}
          </>
        ) : (
          <>
            {onLogin && (
              <SomButton
                size="small"
                onClick={onLogin}
                label={t("SOM_HEADER.LOG_IN")}
              />
            )}
            {onCreateAccount && (
              <SomButton
                primary
                size="small"
                onClick={onCreateAccount}
                label={t("SOM_HEADER.SIGN_UP")}
              />
            )}
          </>
        )}
      </Box>
    </Box>
  )
}

SomHeader.propTypes = {
  /**
   * Optional application name shown next to the logo
   */
  title: PropTypes.string,
  /**
   * Logged in user, or null when logged out
   */
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
  }),
  /**
   * Shows the log in button when logged out
   */
  onLogin: PropTypes.func,
  /**
   * Shows the log out button when logged in
   */
  onLogout: PropTypes.func,
  /**
   * Shows the sign up button when logged out
   */
  onCreateAccount: PropTypes.func,
}

export default SomHeader
