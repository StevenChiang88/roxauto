import { Box, useTheme } from "@mui/material";

/**
 * Hand-crafted frosted-glass backdrop: soft vertical wash plus large
 * saturated pastel blobs — strong enough that the blurred glass
 * surfaces above visibly refract them.
 */
export default function BackgroundDecor() {
  const { palette } = useTheme();
  const isDark = palette.mode === "dark";

  const blobs: Array<{ top: string; left: string; size: number; color: string }> = isDark
    ? [
        { top: "-10%", left: "-8%", size: 680, color: "rgba(59, 130, 246, 0.3)" },
        { top: "25%", left: "65%", size: 760, color: "rgba(14, 165, 233, 0.24)" },
        { top: "58%", left: "5%", size: 640, color: "rgba(99, 102, 241, 0.24)" },
        { top: "82%", left: "60%", size: 560, color: "rgba(59, 130, 246, 0.2)" },
      ]
    : [
        { top: "-10%", left: "-8%", size: 680, color: "rgba(96, 165, 250, 0.75)" },
        { top: "25%", left: "65%", size: 760, color: "rgba(125, 211, 252, 0.8)" },
        { top: "58%", left: "5%", size: 640, color: "rgba(165, 180, 252, 0.7)" },
        { top: "82%", left: "60%", size: 560, color: "rgba(147, 197, 253, 0.65)" },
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
          ? "linear-gradient(180deg, #10141C 0%, #131926 100%)"
          : "linear-gradient(180deg, #F2F6FB 0%, #E7EEF9 100%)",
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
            filter: "blur(70px)",
          }}
        />
      ))}
    </Box>
  );
}
