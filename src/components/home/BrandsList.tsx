import { Grid } from "@mui/material";
import { useTranslation } from "react-i18next";
import Section from "../Section";
import BrandCard from "./BrandCard";
import { BRANDS } from "../../data/brands";

export default function BrandsList() {
  const { t } = useTranslation();

  return (
    <Section overline="Brands" title={t("BrandsBox.BrandsTitle")} subtitle={t("BrandsBox.BrandsText")}>
      <Grid container spacing={3} alignItems="stretch">
        {BRANDS.map((brand) => (
          <BrandCard key={brand.name} name={brand.name} text={t(brand.textKey)} image={brand.image} />
        ))}
      </Grid>
    </Section>
  );
}
