import { useState } from "react";
import {
  alpha,
  AppBar,
  Box,
  Container,
  Drawer,
  IconButton,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Menu as MenuIcon, Close } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import NavMenu from "./NavMenu";
import LanguageMenu from "./LanguageMenu";
import ThemeToggle from "./ThemeToggle";
import { getImage } from "../../lib/images";

function Logo() {
  return (
    <Stack
      component={RouterLink}
      to="/"
      direction="row"
      spacing={1.5}
      alignItems="center"
      sx={{ textDecoration: "none", color: "text.primary" }}
    >
      <Box component="img" src={getImage("roxicon.png")} alt="Rox Auto Parts logo" sx={{ height: 34 }} />
      <Typography sx={{ fontWeight: 800, fontSize: "1.05rem", letterSpacing: "-0.01em" }}>
        Rox Auto Parts
      </Typography>
    </Stack>
  );
}

export default function Appbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: alpha(theme.palette.background.paper, 0.85),
          backdropFilter: "blur(12px)",
          borderBottom: 1,
          borderColor: "divider",
          color: "text.primary",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
            <Logo />
            {!isMobile && <NavMenu />}
            <Stack direction="row" spacing={0.5} alignItems="center">
              <LanguageMenu />
              <ThemeToggle />
              {isMobile && (
                <IconButton color="inherit" aria-label="open menu" onClick={() => setDrawerOpen(true)}>
                  <MenuIcon />
                </IconButton>
              )}
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
      {/* Spacer so content clears the fixed appbar */}
      <Toolbar />

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 260, backgroundImage: "none" } }}
      >
        <Box sx={{ display: "flex", justifyContent: "flex-end", p: 1 }}>
          <IconButton aria-label="close menu" onClick={() => setDrawerOpen(false)}>
            <Close />
          </IconButton>
        </Box>
        <Box sx={{ px: 2, pb: 3, display: "flex", justifyContent: "center" }}>
          <Box component="img" src={getImage("roxicon.png")} alt="Rox Auto Parts logo" sx={{ height: 40 }} />
        </Box>
        <NavMenu direction="column" onNavigate={() => setDrawerOpen(false)} />
      </Drawer>
    </>
  );
}
