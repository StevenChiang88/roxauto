import { Box, useTheme } from "@mui/material";

/**
 * Hand-crafted glassmorphism backdrop: deep navy canvas with vivid
 * violet/cyan/magenta light blobs, strong enough to visibly diffuse
 * through the glass layers above.
 */
export default function BackgroundDecor() {
  const { palette } = useTheme();
  const isDark = palette.mode === "dark";

  const blobs: Array<{ top: string; left: string; size: number; color: string }> = isDark
    ? [
        { top: "-12%", left: "-10%", size: 700, color: "rgba(124, 58, 237, 0.55)" },
        { top: "15%", left: "65%", size: 760, color: "rgba(6, 182, 212, 0.45)" },
        { top: "48%", left: "10%", size: 640, color: "rgba(219, 39, 119, 0.38)" },
        { top: "72%", left: "60%", size: 620, color: "rgba(124, 58, 237, 0.45)" },
        { top: "92%", left: "20%", size: 520, color: "rgba(6, 182, 212, 0.35)" },
      ]
    : [
        { top: "-12%", left: "-10%", size: 700, color: "rgba(167, 139, 250, 0.65)" },
        { top: "15%", left: "65%", size: 760, color: "rgba(103, 232, 249, 0.7)" },
        { top: "48%", left: "10%", size: 640, color: "rgba(249, 168, 212, 0.6)" },
        { top: "78%", left: "55%", size: 560, color: "rgba(167, 139, 250, 0.55)" },
      ];

  return (
    <Box
      aria-hidden
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        overflow: "hidden",
        background: isDark
          ? "radial-gradient(ellipse at 30% 0%, #141B3C 0%, #0B1026 55%)"
          : "linear-gradient(180deg, #F0F3FC 0%, #E5EAF9 100%)",
      }}
    >
      {blobs.map((blob, i) => (
        <Box
          key={i}
          sx={{
            position: "absolute",
            top: blob.top,
            left: blob.left,
            width: blob.size,
            height: blob.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${blob.color} 0%, transparent 70%)`,
            filter: "blur(80px)",
          }}
        />
      ))}
    </Box>
  );
}
