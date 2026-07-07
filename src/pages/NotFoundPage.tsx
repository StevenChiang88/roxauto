import { Box, Container, Typography } from "@mui/material";
import Seo from "../components/Seo";
import CtaButton from "../components/CtaButton";

export default function NotFoundPage() {
  return (
    <Box component="main">
      <Seo title="Page Not Found | Rox Auto Parts" description="The page you are looking for does not exist." path="/404" />
      <Container maxWidth="lg" sx={{ py: { xs: 10, md: 16 }, textAlign: "center" }}>
        <Typography variant="h1" component="h1" sx={{ mb: 2 }}>
          404
        </Typography>
        <Typography variant="subtitle1" sx={{ color: "text.secondary", mb: 4 }}>
          The page you are looking for does not exist.
        </Typography>
        <CtaButton to="/">Back to Home</CtaButton>
      </Container>
    </Box>
  );
}
