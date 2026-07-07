import { createTheme, type PaletteMode, type Theme } from "@mui/material";

/**
 * Glassmorphism — dark-first. Vivid gradient mesh behind translucent
 * glass cards, neon cyan→violet accents, glowing edges.
 */
const RADIUS = 12;
const CYAN = "#22D3EE";
const VIOLET = "#8B5CF6";

export const BRAND = {
  cta: {
    background: "linear-gradient(120deg, rgba(34, 211, 238, 0.55) 0%, rgba(139, 92, 246, 0.65) 100%)",
    color: "#FFFFFF",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.22)",
  },
  heroOverlay: "linear-gradient(rgba(11, 16, 38, 0.68), rgba(11, 16, 38, 0.78))",
} as const;

export function getTheme(mode: PaletteMode): Theme {
  const isDark = mode === "dark";

  const glassBg = isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(255, 255, 255, 0.5)";
  const glassBorder = isDark ? "rgba(255, 255, 255, 0.14)" : "rgba(255, 255, 255, 0.7)";

  return createTheme({
    palette: {
      mode,
      primary: { main: CYAN, contrastText: "#06202A" },
      secondary: { main: VIOLET, contrastText: "#FFFFFF" },
      background: isDark
        ? { default: "#0B1026", paper: glassBg }
        : { default: "#EDF0FA", paper: glassBg },
      text: isDark
        ? { primary: "#EAECFF", secondary: "#A3ACCF" }
        : { primary: "#161B33", secondary: "#4E5878" },
      divider: isDark ? "rgba(255,255,255,0.12)" : "rgba(22,27,51,0.12)",
    },
    shape: { borderRadius: RADIUS },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontSize: "clamp(2rem, 4vw, 3.4rem)", fontWeight: 800, lineHeight: 1.12, letterSpacing: "-0.02em" },
      h2: { fontSize: "clamp(1.5rem, 3vw, 2.3rem)", fontWeight: 700, letterSpacing: "-0.01em" },
      h3: { fontSize: "clamp(1.2rem, 2vw, 1.5rem)", fontWeight: 700 },
      h4: { fontSize: "1.15rem", fontWeight: 600 },
      subtitle1: { fontSize: "1.05rem", lineHeight: 1.7 },
      body1: { fontSize: "1rem", lineHeight: 1.7 },
      button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            backgroundColor: isDark ? "rgba(11, 16, 38, 0.55)" : "rgba(255, 255, 255, 0.55)",
            backdropFilter: "blur(18px) saturate(160%)",
            color: isDark ? "#EAECFF" : "#161B33",
            boxShadow: "none",
            borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(22,27,51,0.08)"}`,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: RADIUS, paddingInline: "1.5rem", paddingBlock: "0.65rem" },
          containedPrimary: {
            background: `linear-gradient(120deg, ${CYAN} 0%, ${VIOLET} 100%)`,
            color: "#FFFFFF",
            boxShadow: "0 8px 28px -10px rgba(139, 92, 246, 0.8)",
            ":hover": {
              background: `linear-gradient(120deg, #3ADCF5 0%, #9B6FF8 100%)`,
              boxShadow: "0 10px 32px -8px rgba(139, 92, 246, 0.9)",
            },
          },
          containedSecondary: {
            boxShadow: "0 8px 28px -10px rgba(139, 92, 246, 0.7)",
          },
          outlinedPrimary: {
            borderColor: "rgba(34, 211, 238, 0.5)",
            backgroundColor: "rgba(34, 211, 238, 0.06)",
            backdropFilter: "blur(12px)",
            color: isDark ? CYAN : "#0E7490",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            borderRadius: RADIUS,
            backgroundColor: glassBg,
            backdropFilter: "blur(18px)",
            border: `1px solid ${glassBorder}`,
            boxShadow: "0 8px 32px rgba(2, 6, 23, 0.35)",
            transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
            ":hover": {
              transform: "translateY(-4px)",
              borderColor: "rgba(34, 211, 238, 0.45)",
              boxShadow: "0 14px 44px rgba(2, 6, 23, 0.5), 0 0 24px rgba(34, 211, 238, 0.12)",
            },
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundImage: "none",
            backgroundColor: isDark ? "rgba(11, 16, 38, 0.75)" : "rgba(255, 255, 255, 0.75)",
            backdropFilter: "blur(24px) saturate(160%)",
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            backgroundImage: "none",
            backgroundColor: isDark ? "rgba(17, 24, 48, 0.8)" : "rgba(255, 255, 255, 0.8)",
            backdropFilter: "blur(20px)",
            border: `1px solid ${glassBorder}`,
          },
        },
      },
    },
  });
}
