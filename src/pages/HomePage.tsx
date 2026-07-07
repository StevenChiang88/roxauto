import { Box } from "@mui/material";
import Seo from "../components/Seo";
import HomeBanner from "../components/home/HomeBanner";
import BrandsList from "../components/home/BrandsList";
import About from "../components/home/About";
import ContactBox from "../components/ContactBox";

export default function HomePage() {
  return (
    <Box component="main">
      <Seo
        title="Rox Auto Parts | Taiwan Automotive Parts Exporter Since 1976"
        description="Rox Auto Parts has supplied quality Taiwanese automotive parts worldwide since 1976 — engine, brake, suspension, body and electric parts for SASAKI, NISHIOKA, TOKAI and more."
        path="/"
      />
      <HomeBanner />
      <BrandsList />
      <About />
      <ContactBox />
    </Box>
  );
}
