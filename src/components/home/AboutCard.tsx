import { Card, Grid, Typography } from "@mui/material";
import { getImage } from "../../lib/images";

interface AboutCardProps {
  icon: string;
  title: string;
  text: string;
}

export default function AboutCard({ icon, title, text }: AboutCardProps) {
  return (
    <Grid item xs={12} sm={6}>
      <Card sx={{ height: "100%", p: 3, textAlign: "center", borderRadius: 4 }}>
        <Grid container direction="column" alignItems="center" spacing={1.5}>
          <Grid item>
            <img src={getImage(`icons/${icon}`)} alt="" aria-hidden height={44} loading="lazy" />
          </Grid>
          <Grid item>
            <Typography variant="h4" component="h3">{title}</Typography>
          </Grid>
          <Grid item>
            <Typography sx={{ color: "text.secondary" }}>{text}</Typography>
          </Grid>
        </Grid>
      </Card>
    </Grid>
  );
}
