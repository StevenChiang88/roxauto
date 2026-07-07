import { Box, Card, Container } from "@mui/material";
import { useTranslation } from "react-i18next";
import Seo from "../components/Seo";
import PageBanner from "../components/PageBanner";
import EmailForm from "../components/EmailForm";
import ContactBox from "../components/ContactBox";

export default function ContactPage() {
  const { t } = useTranslation();

  return (
    <Box component="main">
      <Seo
        title="Contact Us | Rox Auto Parts"
        description={t("ContactPage.ContactBannerText")}
        path="/contact"
      />
      <PageBanner title={t("ContactPage.ContactBannerTitle")} content={t("ContactPage.ContactBannerText")} />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Card sx={{ borderRadius: 4, p: { xs: 3, md: 6 } }}>
          <EmailForm />
        </Card>
      </Container>
      <ContactBox />
    </Box>
  );
}
