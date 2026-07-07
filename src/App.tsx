import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Box, CircularProgress, CssBaseline, ThemeProvider, useMediaQuery, type PaletteMode } from "@mui/material";
import Appbar from "./components/appbar/Appbar";
import BackgroundDecor from "./components/BackgroundDecor";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import HomePage from "./pages/HomePage";

const BrandsPage = lazy(() => import("./pages/BrandsPage"));
const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
import { ColorModeContext } from "./theme/ColorModeContext";
import { getTheme } from "./theme/theme";

const MODE_KEY = "roxauto:mode";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

export default function App() {
  const prefersLight = useMediaQuery("(prefers-color-scheme: light)");
  const [mode, setMode] = useState<PaletteMode>(() => {
    const stored = localStorage.getItem(MODE_KEY);
    // Glassmorphism is dark-first: only follow an explicit light preference
    return stored === "dark" || stored === "light" ? stored : prefersLight ? "light" : "dark";
  });

  const colorMode = useMemo(
    () => ({
      mode,
      toggleColorMode: () =>
        setMode((prev) => {
          const next = prev === "light" ? "dark" : "light";
          localStorage.setItem(MODE_KEY, next);
          return next;
        }),
    }),
    [mode]
  );

  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BackgroundDecor />
        <ScrollToTop />
        <Appbar />
        <Suspense
          fallback={
            <Box sx={{ display: "flex", justifyContent: "center", py: 16, minHeight: "60vh" }}>
              <CircularProgress />
            </Box>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/brands" element={<BrandsPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Legacy capitalized URLs */}
            <Route path="/Brands" element={<Navigate to="/brands" replace />} />
            <Route path="/Products" element={<Navigate to="/products" replace />} />
            <Route path="/Contact" element={<Navigate to="/contact" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
        <Footer />
        <BackToTop />
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
