import { Card, CardContent, CardMedia, Grid, Typography } from "@mui/material";
import { getImage } from "../../lib/images";

interface BrandCardProps {
  name: string;
  text: string;
  image: string;
}

export default function BrandCard({ name, text, image }: BrandCardProps) {
  return (
    <Grid item xs={12} sm={6}>
      <Card sx={{ height: "100%" }}>
        <CardMedia
          component="img"
          image={getImage(image)}
          alt={`${name} auto parts`}
          loading="lazy"
          sx={{ width: "calc(100% - 24px)", m: 1.5, mb: 0, borderRadius: 1 }}
        />
        <CardContent sx={{ p: 3 }}>
          <Typography variant="h3" component="h3" gutterBottom>
            {name}
          </Typography>
          <Typography sx={{ color: "text.secondary" }}>{text}</Typography>
        </CardContent>
      </Card>
    </Grid>
  );
}
