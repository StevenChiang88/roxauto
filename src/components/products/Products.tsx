import { Box, Grid } from "@mui/material";
import { useTranslation } from "react-i18next";
import ProductCard from "./ProductCard";
import PartsTabs, { type PartsTabData } from "../PartsTabs";
import type { PartCategory } from "../../i18n/types";

export default function Products() {
  const { t } = useTranslation();
  const categories = t("ProductsPage.PartsItem", { returnObjects: true }) as unknown as PartCategory[];

  const tabs: PartsTabData[] = categories.map((category) => ({
    label: category.name,
    items: category.Parts,
  }));

  return (
    <Box>
      <Grid container spacing={3} alignItems="stretch">
        {categories.map((category) => (
          <ProductCard key={category.id} name={category.name} english={category.english} />
        ))}
      </Grid>
      <Box sx={{ mt: 6 }}>
        <PartsTabs tabs={tabs} ariaLabel="product part categories" />
      </Box>
    </Box>
  );
}
