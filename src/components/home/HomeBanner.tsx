import { Box, Container, Grid, Typography } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import CtaButton from "../CtaButton";
import PhotoSlider from "../PhotoSlider";

const OFFICE_PHOTOS = ["Office/01.jpeg", "Office/02.jpg"];

export default function HomeBanner() {
  const { t } = useTranslation();

  return (
    <Box component="section" sx={{ backgroundColor: "background.paper", py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography
              sx={{ color: "primary.main", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.8rem", mb: 2 }}
            >
              {t("About.AboutTitle")} · Since 1976
            </Typography>
            <Typography variant="h1" component="h1" sx={{ color: "text.primary" }}>
              {t("HomePage.BannerTitle1")}{" "}
              <Box component="span" sx={{ color: "primary.main" }}>
                {t("HomePage.BannerTitle2")}
              </Box>
            </Typography>
            <Typography variant="subtitle1" sx={{ color: "text.secondary", mt: 3 }}>
              {t("HomePage.BannerText1")}
            </Typography>
            <Typography variant="subtitle1" sx={{ color: "text.secondary", mt: 2 }}>
              {t("HomePage.BannerText3")}
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mt: 4 }}>
              <CtaButton to="/contact" color="primary" size="large" endIcon={<ArrowForward />}>
                {t("generalButton.Contact")}
              </CtaButton>
              <CtaButton to="/products" variant="outlined" color="primary" size="large">
                {t("generalButton.Products")}
              </CtaButton>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <PhotoSlider photos={OFFICE_PHOTOS} altPrefix="Rox Auto Parts office" />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
