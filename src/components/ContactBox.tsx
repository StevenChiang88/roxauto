import { Box, Container, Typography } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import CtaButton from "./CtaButton";
import { BRAND } from "../theme/theme";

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
          borderRadius: 1,
          color: BRAND.cta.color,
          background: BRAND.cta.background,
          backdropFilter: BRAND.cta.backdropFilter,
          border: BRAND.cta.border,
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
