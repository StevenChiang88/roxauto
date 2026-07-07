import { Box, useTheme } from "@mui/material";

/**
 * Hand-crafted frosted-glass backdrop: a soft vertical wash with three
 * large pastel blobs, heavily blurred so the glass surfaces above have
 * something to refract.
 */
export default function BackgroundDecor() {
  const { palette } = useTheme();
  const isDark = palette.mode === "dark";

  const blobs: Array<{ top: string; left: string; size: number; color: string }> = isDark
    ? [
        { top: "-12%", left: "-8%", size: 560, color: "rgba(59, 130, 246, 0.18)" },
        { top: "35%", left: "68%", size: 640, color: "rgba(14, 165, 233, 0.14)" },
        { top: "72%", left: "8%", size: 520, color: "rgba(99, 102, 241, 0.14)" },
      ]
    : [
        { top: "-12%", left: "-8%", size: 560, color: "rgba(147, 197, 253, 0.55)" },
        { top: "35%", left: "68%", size: 640, color: "rgba(186, 230, 253, 0.6)" },
        { top: "72%", left: "8%", size: 520, color: "rgba(199, 210, 254, 0.5)" },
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
          : "linear-gradient(180deg, #F2F6FB 0%, #E9EFF8 100%)",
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
