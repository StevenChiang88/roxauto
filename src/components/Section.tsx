import { Box, Container, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface SectionProps {
  overline?: string;
  title?: string;
  subtitle?: string;
  children?: ReactNode;
  /** Use the paper background to alternate section colors */
  paper?: boolean;
  id?: string;
}

/** Consistent page section with optional heading block. */
export default function Section({ overline, title, subtitle, children, paper, id }: SectionProps) {
  return (
    <Box id={id} component="section" sx={{ py: { xs: 6, md: 10 }, backgroundColor: paper ? "background.paper" : "transparent" }}>
      <Container maxWidth="lg">
        {(overline || title || subtitle) && (
          <Box sx={{ mb: { xs: 4, md: 6 }, textAlign: "center", maxWidth: 720, mx: "auto" }}>
            {overline && (
              <Typography sx={{ color: "primary.main", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.8rem", mb: 1 }}>
                {overline}
              </Typography>
            )}
            {title && (
              <Typography variant="h2" component="h2" sx={{ color: "text.primary" }}>
                {title}
              </Typography>
            )}
            {subtitle && (
              <Typography variant="subtitle1" sx={{ color: "text.secondary", mt: 2 }}>
                {subtitle}
              </Typography>
            )}
          </Box>
        )}
        {children}
      </Container>
    </Box>
  );
}
