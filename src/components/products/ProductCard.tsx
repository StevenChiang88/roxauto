import { Card, CardContent, CardMedia, Grid, Typography } from "@mui/material";
import { getImage } from "../../lib/images";

interface ProductCardProps {
  /** Localized category name */
  name: string;
  /** English name — also the image filename */
  english: string;
}

export default function ProductCard({ name, english }: ProductCardProps) {
  return (
    <Grid item xs={12} sm={6} md={3}>
      <Card sx={{ height: "100%", borderRadius: 4 }}>
        <CardMedia component="img" image={getImage(`Products/${english}.jpg`)} alt={english} loading="lazy" />
        <CardContent>
          <Typography variant="h4" component="h3" align="center">
            {name}
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  );
}
