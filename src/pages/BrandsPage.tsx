import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import Seo from "../components/Seo";
import PageBanner from "../components/PageBanner";
import Section from "../components/Section";
import PartsTabs, { type PartsTabData } from "../components/PartsTabs";
import BrandShowcase from "../components/brands/BrandShowcase";
import ContactBox from "../components/ContactBox";
import { BRANDS } from "../data/brands";
import { getImage } from "../lib/images";

export default function BrandsPage() {
  const { t } = useTranslation();

  const brandTabs: PartsTabData[] = BRANDS.filter((brand) => brand.partsKey).map((brand) => ({
    label: brand.name,
    image: getImage(brand.image),
    imageAlt: `${brand.name} auto parts`,
    items: t(brand.partsKey as string, { returnObjects: true }) as unknown as string[],
  }));

  return (
    <Box component="main">
      <Seo
        title="Our Brands — SASAKI, NISHIOKA, TOKAI | Rox Auto Parts"
        description={t("BrandsPage.BannerText")}
        path="/brands"
      />
      <PageBanner title={t("BrandsPage.BannerTitle")} content={t("BrandsPage.BannerText")} />
      <Section>
        <PartsTabs tabs={brandTabs} ariaLabel="brand part lists" />
      </Section>
      <Section paper>
        <BrandShowcase />
      </Section>
      <ContactBox />
    </Box>
  );
}
