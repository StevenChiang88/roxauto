import { alpha, createTheme, type PaletteMode, type Theme } from "@mui/material";

/**
 * Frosted Glass — airy, macOS-like. Soft pastel canvas behind
 * translucent white surfaces with heavy blur and hairline light borders.
 */
const RADIUS = 10;
const ACCENT = "#3B82F6";
const ACCENT_SECONDARY = "#0EA5E9";

export const BRAND = {
  cta: {
    background: "linear-gradient(120deg, rgba(37, 99, 235, 0.88) 0%, rgba(59, 130, 246, 0.78) 100%)",
    color: "#FFFFFF",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.35)",
  },
  heroOverlay: "linear-gradient(rgba(15, 23, 42, 0.6), rgba(15, 23, 42, 0.6))",
} as const;

export function getTheme(mode: PaletteMode): Theme {
  const isDark = mode === "dark";

  const glassBorder = isDark ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.65)";
  const glassBg = isDark ? "rgba(22, 28, 40, 0.55)" : "rgba(255, 255, 255, 0.55)";

  return createTheme({
    palette: {
      mode,
      primary: { main: ACCENT },
      secondary: { main: ACCENT_SECONDARY, contrastText: "#FFFFFF" },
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
            backgroundColor: isDark ? "rgba(16, 20, 28, 0.6)" : "rgba(255, 255, 255, 0.6)",
            backdropFilter: "blur(20px) saturate(180%)",
            color: isDark ? "#EDF1F7" : "#1C2434",
            boxShadow: "none",
            borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(28,36,52,0.08)"}`,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: RADIUS, paddingInline: "1.4rem", paddingBlock: "0.6rem" },
          containedPrimary: {
            boxShadow: "0 8px 24px -10px rgba(59, 130, 246, 0.7)",
            ":hover": { boxShadow: "0 10px 28px -8px rgba(59, 130, 246, 0.8)" },
          },
          outlinedPrimary: {
            backgroundColor: alpha("#FFFFFF", isDark ? 0.04 : 0.4),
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
            backdropFilter: "blur(20px) saturate(160%)",
            border: `1px solid ${glassBorder}`,
            boxShadow: isDark
              ? "0 8px 32px rgba(0, 0, 0, 0.35)"
              : "0 8px 32px rgba(28, 36, 52, 0.08)",
            transition: "transform 0.25s ease, box-shadow 0.25s ease",
            ":hover": {
              transform: "translateY(-3px)",
              boxShadow: isDark
                ? "0 14px 40px rgba(0, 0, 0, 0.5)"
                : "0 14px 40px rgba(28, 36, 52, 0.14)",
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
            backgroundColor: isDark ? "rgba(22, 28, 40, 0.75)" : "rgba(255, 255, 255, 0.75)",
            backdropFilter: "blur(20px) saturate(180%)",
            border: `1px solid ${glassBorder}`,
          },
        },
      },
    },
  });
}
