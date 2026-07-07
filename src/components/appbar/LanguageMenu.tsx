import { useState } from "react";
import { IconButton, Menu, MenuItem, Tooltip } from "@mui/material";
import { Language } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { LANGUAGES } from "../../i18n/resources";

export default function LanguageMenu() {
  const { i18n } = useTranslation();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  return (
    <>
      <Tooltip title="Language / Idioma">
        <IconButton
          color="inherit"
          aria-label="change language"
          onClick={(e) => setAnchorEl(e.currentTarget)}
        >
          <Language />
        </IconButton>
      </Tooltip>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
        {LANGUAGES.map((lng) => (
          <MenuItem
            key={lng.code}
            selected={i18n.language === lng.code}
            onClick={() => {
              void i18n.changeLanguage(lng.code);
              setAnchorEl(null);
            }}
          >
            {lng.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
