import { Box, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const NAV_ITEMS = [
  { to: "/", labelKey: "appBar.Home", end: true },
  { to: "/brands", labelKey: "appBar.Brands" },
  { to: "/products", labelKey: "appBar.Products" },
  { to: "/contact", labelKey: "appBar.Contact" },
] as const;

interface NavMenuProps {
  direction?: "row" | "column";
  onNavigate?: () => void;
}

export default function NavMenu({ direction = "row", onNavigate }: NavMenuProps) {
  const { t } = useTranslation();

  return (
    <Stack component="nav" direction={direction} spacing={direction === "row" ? 1 : 0.5} alignItems="center">
      {NAV_ITEMS.map((item) => (
        <Box
          key={item.to}
          component={NavLink}
          to={item.to}
          end={"end" in item && item.end}
          onClick={onNavigate}
          sx={{
            textDecoration: "none",
            color: "text.secondary",
            fontWeight: 600,
            fontSize: "0.95rem",
            px: 1.75,
            py: 1,
            borderRadius: 2,
            transition: "color 0.2s ease, background-color 0.2s ease",
            "&:hover": { color: "text.primary", backgroundColor: "action.hover" },
            "&.active": { color: "primary.main" },
          }}
        >
          {t(item.labelKey)}
        </Box>
      ))}
    </Stack>
  );
}
