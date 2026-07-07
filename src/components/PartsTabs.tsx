import { useState, type SyntheticEvent } from "react";
import { Box, Grid, ListItem, Tab, Tabs } from "@mui/material";

export interface PartsTabData {
  label: string;
  image?: string;
  imageAlt?: string;
  items: string[];
}

interface PartsTabsProps {
  tabs: PartsTabData[];
  ariaLabel: string;
}

/** Tabbed part lists — shared by the Brands and Products pages. */
export default function PartsTabs({ tabs, ariaLabel }: PartsTabsProps) {
  const [value, setValue] = useState(0);
  const handleChange = (_event: SyntheticEvent, newValue: number) => setValue(newValue);

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons
          allowScrollButtonsMobile
          aria-label={ariaLabel}
        >
          {tabs.map((tab, index) => (
            <Tab key={tab.label} label={tab.label} id={`parts-tab-${index}`} aria-controls={`parts-tabpanel-${index}`} />
          ))}
        </Tabs>
      </Box>

      {tabs.map((tab, index) => (
        <Box
          key={tab.label}
          role="tabpanel"
          hidden={value !== index}
          id={`parts-tabpanel-${index}`}
          aria-labelledby={`parts-tab-${index}`}
          sx={{ py: 3 }}
        >
          {value === index && (
            <>
              {tab.image && (
                <Box
                  component="img"
                  src={tab.image}
                  alt={tab.imageAlt ?? tab.label}
                  loading="lazy"
                  sx={{ width: { xs: "100%", sm: 380, md: 480 }, borderRadius: 1, mb: 2 }}
                />
              )}
              <Grid container sx={{ color: "text.primary" }}>
                {tab.items.map((item) => (
                  <Grid key={item} item xs={12} sm={6} md={4}>
                    <ListItem divider>{item}</ListItem>
                  </Grid>
                ))}
              </Grid>
            </>
          )}
        </Box>
      ))}
    </Box>
  );
}
