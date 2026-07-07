import { createTheme, type PaletteMode, type Theme } from "@mui/material";

/**
 * Design tokens — the style branches (clean / industrial) only need to
 * change this file to swap the whole look.
 */
const ACCENT = "#2563EB"; // primary brand accent (blue)
const ACCENT_SECONDARY = "#F59E0B"; // CTA accent (amber)

export function getTheme(mode: PaletteMode): Theme {
  const isDark = mode === "dark";

  return createTheme({
    palette: {
      mode,
      primary: { main: ACCENT },
      secondary: { main: ACCENT_SECONDARY, contrastText: "#FFFFFF" },
      background: isDark
        ? { default: "#0F1420", paper: "#161D2E" }
        : { default: "#F6F8FB", paper: "#FFFFFF" },
      text: isDark
        ? { primary: "#E8ECF4", secondary: "#9AA5B8" }
        : { primary: "#101828", secondary: "#5D6B82" },
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontSize: "clamp(2rem, 4vw, 3.25rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.02em" },
      h2: { fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 700, letterSpacing: "-0.01em" },
      h3: { fontSize: "clamp(1.2rem, 2vw, 1.5rem)", fontWeight: 700 },
      h4: { fontSize: "1.15rem", fontWeight: 600 },
      subtitle1: { fontSize: "1.05rem", lineHeight: 1.7 },
      body1: { fontSize: "1rem", lineHeight: 1.7 },
      button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 10, paddingInline: "1.4rem", paddingBlock: "0.6rem" },
          containedPrimary: {
            boxShadow: "0 8px 20px -8px rgba(37, 99, 235, 0.6)",
            ":hover": { boxShadow: "0 10px 24px -6px rgba(37, 99, 235, 0.7)" },
          },
          containedSecondary: {
            boxShadow: "0 8px 20px -8px rgba(245, 158, 11, 0.6)",
            ":hover": { boxShadow: "0 10px 24px -6px rgba(245, 158, 11, 0.7)" },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(16,24,40,0.08)"}`,
            boxShadow: isDark
              ? "0 4px 20px rgba(0,0,0,0.35)"
              : "0 4px 20px rgba(16,24,40,0.06)",
            transition: "transform 0.25s ease, box-shadow 0.25s ease",
            ":hover": {
              transform: "translateY(-4px)",
              boxShadow: isDark
                ? "0 12px 32px rgba(0,0,0,0.5)"
                : "0 12px 32px rgba(16,24,40,0.12)",
            },
          },
        },
      },
      MuiAppBar: { styleOverrides: { root: { backgroundImage: "none" } } },
    },
  });
}
