import { Box, Container, Typography } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import CtaButton from "./CtaButton";

/** Full-width call-to-action band. */
export default function ContactBox() {
  const { t } = useTranslation();
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          gap: 3,
          p: { xs: 4, md: 6 },
          borderRadius: 4,
          color: "#FFFFFF",
          background: "linear-gradient(120deg, #2563EB 0%, #1E40AF 100%)",
        }}
      >
        <Box>
          <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
            {t("ContactBox.Title")}
          </Typography>
          <Typography sx={{ opacity: 0.9 }}>{t("ContactBox.Text")}</Typography>
        </Box>
        <CtaButton to="/contact" color="secondary" size="large" endIcon={<ArrowForward />}>
          {t("ContactBox.Button")}
        </CtaButton>
      </Box>
    </Container>
  );
}
