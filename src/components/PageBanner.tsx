import { Box, Container, Typography } from "@mui/material";
import { getImage } from "../lib/images";

interface PageBannerProps {
  title: string;
  content: string;
}

/** Hero banner for inner pages (replaces GeneralBanner). */
export default function PageBanner({ title, content }: PageBannerProps) {
  return (
    <Box
      sx={{
        position: "relative",
        color: "#FFFFFF",
        py: { xs: 8, md: 12 },
        backgroundImage: `linear-gradient(rgba(10, 15, 28, 0.72), rgba(10, 15, 28, 0.72)), url(${getImage("GeneralBannerImg.png")})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Container maxWidth="lg" sx={{ textAlign: "center" }}>
        <Typography variant="h1" component="h1" sx={{ mb: 2 }}>
          {title}
        </Typography>
        <Typography variant="subtitle1" sx={{ maxWidth: 720, mx: "auto", opacity: 0.9 }}>
          {content}
        </Typography>
      </Container>
    </Box>
  );
}
