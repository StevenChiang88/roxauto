import { Box, Container, Grid, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import AboutCard from "./AboutCard";
import CtaButton from "../CtaButton";

const ABOUT_ICONS = ["Taiwan-icon.svg", "Gears-icon.svg", "Dollar-icon.svg", "handshake-icon.svg"];

export default function About() {
  const { t } = useTranslation();

  const aboutData = ABOUT_ICONS.map((icon, i) => ({
    icon,
    title: t(`About.AboutBoxTitle${i + 1}`),
    text: t(`About.AboutBoxText${i + 1}`),
  }));

  return (
    <Box component="section" sx={{ backgroundColor: "background.paper", py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 8 }}>
          <Grid item xs={12} md={5}>
            <Typography sx={{ color: "primary.main", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.8rem", mb: 1 }}>
              {t("About.AboutTitle")}
            </Typography>
            <Typography variant="h2" component="h2" sx={{ color: "text.primary", mb: 2 }}>
              Rox Auto Parts
            </Typography>
            <Typography sx={{ color: "text.secondary", mb: 2 }}>{t("About.AboutText1")}</Typography>
            <Typography sx={{ color: "text.secondary", mb: 4 }}>{t("About.AboutText2")}</Typography>
            <CtaButton to="/products" color="secondary">
              {t("generalButton.Products")}
            </CtaButton>
          </Grid>
          <Grid item xs={12} md={7}>
            <Grid container spacing={2.5} alignItems="stretch">
              {aboutData.map((item) => (
                <AboutCard key={item.icon} icon={item.icon} title={item.title} text={item.text} />
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
