import { Box, Container, Divider, IconButton, Stack, Typography } from "@mui/material";
import { Email, Facebook } from "@mui/icons-material";
import { getImage } from "../lib/images";
import NavMenu from "./appbar/NavMenu";
import { COMPANY_NAME, CONTACT_EMAIL, FACEBOOK_URL } from "../config/site";

export default function Footer() {
  return (
    <Box component="footer" sx={{ backgroundColor: "#0B0E14", color: "#E8ECF4", py: 6, mt: "auto" }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={4}
          alignItems="center"
          justifyContent="space-between"
        >
          <Stack spacing={1.5} alignItems={{ xs: "center", md: "flex-start" }}>
            <Box component="img" src={getImage("roxicon.png")} alt="Rox Auto Parts logo" sx={{ height: 36 }} />
            <Typography sx={{ fontWeight: 700 }}>Rox Auto Parts</Typography>
            <Stack direction="row" spacing={1}>
              <IconButton
                component="a"
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rox Auto Parts on Facebook"
                sx={{ color: "#9AA5B8", "&:hover": { color: "#FFFFFF" } }}
              >
                <Facebook />
              </IconButton>
              <IconButton
                component="a"
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label="Email Rox Auto Parts"
                sx={{ color: "#9AA5B8", "&:hover": { color: "#FFFFFF" } }}
              >
                <Email />
              </IconButton>
            </Stack>
          </Stack>

          <Box sx={{ "& a": { color: "#9AA5B8" }, "& a:hover": { color: "#FFFFFF" }, "& a.active": { color: "#FFFFFF" } }}>
            <NavMenu direction="row" />
          </Box>
        </Stack>

        <Divider sx={{ my: 3, borderColor: "rgba(255,255,255,0.12)" }} />
        <Typography align="center" sx={{ color: "#9AA5B8", fontSize: "0.85rem" }}>
          Copyright © {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
