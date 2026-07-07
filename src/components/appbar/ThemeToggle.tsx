import { IconButton, Tooltip } from "@mui/material";
import { DarkMode, LightMode } from "@mui/icons-material";
import { useColorMode } from "../../theme/ColorModeContext";

export default function ThemeToggle() {
  const { mode, toggleColorMode } = useColorMode();
  return (
    <Tooltip title={mode === "light" ? "Dark mode" : "Light mode"}>
      <IconButton color="inherit" aria-label="toggle color mode" onClick={toggleColorMode}>
        {mode === "light" ? <DarkMode /> : <LightMode />}
      </IconButton>
    </Tooltip>
  );
}
