import { alpha, createTheme, type PaletteMode, type Theme } from "@mui/material";

/**
 * Frosted Glass — airy, macOS-like. Soft pastel canvas behind
 * translucent white surfaces with heavy blur and hairline light borders.
 * CTAs pop in warm coral-orange against the cool blue/white palette.
 */
const RADIUS = 10;
const ACCENT = "#3B82F6";
const POP = "#F4511E";
const POP_GRADIENT = "linear-gradient(120deg, #FF8A3D 0%, #F4511E 100%)";

export const BRAND = {
  cta: {
    background: "linear-gradient(120deg, rgba(37, 99, 235, 0.82) 0%, rgba(59, 130, 246, 0.72) 100%)",
    color: "#FFFFFF",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.4)",
  },
  heroOverlay: "linear-gradient(rgba(15, 23, 42, 0.6), rgba(15, 23, 42, 0.6))",
} as const;

export function getTheme(mode: PaletteMode): Theme {
  const isDark = mode === "dark";

  const glassBg = isDark ? "rgba(24, 31, 44, 0.5)" : "rgba(255, 255, 255, 0.45)";
  const glassBorder = isDark ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.75)";
  const glassHighlight = isDark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.85)";

  return createTheme({
    palette: {
      mode,
      primary: { main: ACCENT },
      secondary: { main: POP, contrastText: "#FFFFFF" },
      background: isDark
        ? { default: "#10141C", paper: glassBg }
        : { default: "#EEF2F7", paper: glassBg },
      text: isDark
        ? { primary: "#EDF1F7", secondary: "#9FA9BC" }
        : { primary: "#1C2434", secondary: "#5A6B85" },
    },
    shape: { borderRadius: RADIUS },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontSize: "clamp(2rem, 4vw, 3.25rem)", fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em" },
      h2: { fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 700, letterSpacing: "-0.01em" },
      h3: { fontSize: "clamp(1.2rem, 2vw, 1.5rem)", fontWeight: 600 },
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
            backgroundColor: isDark ? "rgba(16, 20, 28, 0.6)" : "rgba(255, 255, 255, 0.55)",
            backdropFilter: "blur(20px) saturate(180%)",
            color: isDark ? "#EDF1F7" : "#1C2434",
            boxShadow: `inset 0 -1px 0 ${isDark ? "rgba(255,255,255,0.1)" : "rgba(28,36,52,0.08)"}`,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: RADIUS, paddingInline: "1.4rem", paddingBlock: "0.6rem" },
          containedPrimary: {
            background: POP_GRADIENT,
            color: "#FFFFFF",
            boxShadow: "0 8px 24px -10px rgba(244, 81, 30, 0.75)",
            ":hover": {
              background: "linear-gradient(120deg, #FF9A55 0%, #FF5C2B 100%)",
              boxShadow: "0 10px 28px -8px rgba(244, 81, 30, 0.85)",
            },
          },
          containedSecondary: {
            background: POP_GRADIENT,
            color: "#FFFFFF",
            boxShadow: "0 8px 24px -10px rgba(244, 81, 30, 0.75)",
            ":hover": {
              background: "linear-gradient(120deg, #FF9A55 0%, #FF5C2B 100%)",
              boxShadow: "0 10px 28px -8px rgba(244, 81, 30, 0.85)",
            },
          },
          outlinedPrimary: {
            borderColor: alpha(ACCENT, 0.5),
            backgroundColor: alpha("#FFFFFF", isDark ? 0.06 : 0.45),
            backdropFilter: "blur(12px)",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            borderRadius: RADIUS,
            backgroundColor: glassBg,
            backdropFilter: "blur(24px) saturate(180%)",
            border: `1px solid ${glassBorder}`,
            boxShadow: `inset 0 1px 0 ${glassHighlight}, ${
              isDark ? "0 8px 32px rgba(0, 0, 0, 0.35)" : "0 8px 32px rgba(28, 36, 52, 0.1)"
            }`,
            transition: "transform 0.25s ease, box-shadow 0.25s ease",
            ":hover": {
              transform: "translateY(-3px)",
              boxShadow: `inset 0 1px 0 ${glassHighlight}, ${
                isDark ? "0 14px 44px rgba(0, 0, 0, 0.5)" : "0 14px 44px rgba(28, 36, 52, 0.16)"
              }`,
            },
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundImage: "none",
            backgroundColor: isDark ? "rgba(16, 20, 28, 0.7)" : "rgba(255, 255, 255, 0.7)",
            backdropFilter: "blur(24px) saturate(180%)",
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            backgroundImage: "none",
            backgroundColor: isDark ? "rgba(24, 31, 44, 0.75)" : "rgba(255, 255, 255, 0.75)",
            backdropFilter: "blur(20px) saturate(180%)",
            border: `1px solid ${glassBorder}`,
          },
        },
      },
    },
  });
}
