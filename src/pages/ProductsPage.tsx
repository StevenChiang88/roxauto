import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import Seo from "../components/Seo";
import PageBanner from "../components/PageBanner";
import Section from "../components/Section";
import Products from "../components/products/Products";
import ContactBox from "../components/ContactBox";

export default function ProductsPage() {
  const { t } = useTranslation();

  return (
    <Box component="main">
      <Seo
        title="Products — Engine, Brake, Suspension & Body Parts | Rox Auto Parts"
        description={t("ProductsPage.BannerText")}
        path="/products"
      />
      <PageBanner title={t("ProductsPage.BannerTitle")} content={t("ProductsPage.BannerText")} />
      <Section>
        <Products />
      </Section>
      <ContactBox />
    </Box>
  );
}
