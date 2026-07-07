import { Box, Card, CardContent, CardMedia, Grid, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import PhotoSlider from "../PhotoSlider";
import { BRANDS } from "../../data/brands";
import { getImage } from "../../lib/images";

/** Detailed brand sections with photo sliders (Brands page). */
export default function BrandShowcase() {
  const { t } = useTranslation();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {BRANDS.map((brand, index) => (
        <Card
          key={brand.name}
          component="article"
          sx={{ borderRadius: 4, p: { xs: 2, md: 4 } }}
        >
          <Grid container spacing={4} alignItems="center" direction={{ xs: "column", md: index % 2 ? "row-reverse" : "row" }}>
            <Grid item xs={12} md={6}>
              <CardMedia
                component="img"
                image={getImage(brand.image)}
                alt={`${brand.name} auto parts`}
                loading="lazy"
                sx={{ borderRadius: 3 }}
              />
              <CardContent sx={{ px: 0 }}>
                <Typography variant="h3" component="h3" gutterBottom>
                  {brand.name}
                </Typography>
                <Typography sx={{ color: "text.secondary", mb: 1.5 }}>{t(brand.textKey)}</Typography>
                <Typography sx={{ color: "text.secondary" }}>{t(brand.contentKey)}</Typography>
              </CardContent>
            </Grid>
            <Grid item xs={12} md={6} sx={{ width: "100%" }}>
              <PhotoSlider photos={brand.slider} altPrefix={`${brand.name} product photo`} />
            </Grid>
          </Grid>
        </Card>
      ))}
    </Box>
  );
}
