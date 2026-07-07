import { Box, useTheme } from "@mui/material";

/**
 * Hand-crafted glassmorphism backdrop: deep navy canvas with vivid
 * violet/cyan/magenta light blobs for the glass layers to diffuse.
 */
export default function BackgroundDecor() {
  const { palette } = useTheme();
  const isDark = palette.mode === "dark";

  const blobs: Array<{ top: string; left: string; size: number; color: string }> = isDark
    ? [
        { top: "-15%", left: "-10%", size: 620, color: "rgba(124, 58, 237, 0.4)" },
        { top: "20%", left: "70%", size: 680, color: "rgba(6, 182, 212, 0.32)" },
        { top: "65%", left: "15%", size: 560, color: "rgba(219, 39, 119, 0.26)" },
        { top: "80%", left: "70%", size: 480, color: "rgba(124, 58, 237, 0.3)" },
      ]
    : [
        { top: "-15%", left: "-10%", size: 620, color: "rgba(167, 139, 250, 0.45)" },
        { top: "20%", left: "70%", size: 680, color: "rgba(103, 232, 249, 0.5)" },
        { top: "65%", left: "15%", size: 560, color: "rgba(249, 168, 212, 0.4)" },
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
            filter: "blur(90px)",
          }}
        />
      ))}
    </Box>
  );
}
