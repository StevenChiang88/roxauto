import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Alert, Box, Button, CircularProgress, Grid, TextField, Typography } from "@mui/material";
import { Send } from "@mui/icons-material";
import { useTranslation } from "react-i18next";

type Status = "idle" | "sending" | "success" | "error";

export default function EmailForm() {
  const { t } = useTranslation();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const sendEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) return;

    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      formRef.current.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Grid container spacing={{ xs: 4, md: 8 }}>
      <Grid item xs={12} md={6}>
        <Typography variant="h2" component="h2" sx={{ mb: 1 }}>
          {t("ContactPage.ContactTitle")}
        </Typography>
        <Typography sx={{ color: "text.secondary", fontWeight: 600, mb: 3 }}>
          {t("ContactPage.ContactSubTitle")}
        </Typography>
        <Typography sx={{ color: "text.secondary", mb: 3 }}>{t("ContactPage.ContactText1")}</Typography>
        <Typography sx={{ color: "text.secondary" }}>{t("ContactPage.ContactText2")}</Typography>
        <Typography sx={{ color: "text.secondary", mt: 1 }}>{t("ContactPage.ContactText3")}</Typography>
      </Grid>

      <Grid item xs={12} md={6}>
        <Box component="form" ref={formRef} onSubmit={(e) => void sendEmail(e)} sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
          <TextField fullWidth size="small" label={t("ContactPage.ContactForm1")} required type="text" name="user_company" />
          <TextField fullWidth size="small" label={t("ContactPage.ContactForm2")} required type="email" name="user_email" />
          <TextField fullWidth size="small" label={t("ContactPage.ContactForm3")} type="text" name="user_name" />
          <TextField fullWidth size="small" label={t("ContactPage.ContactForm4")} type="tel" name="user_phone" />
          <TextField fullWidth multiline rows={4} label={t("ContactPage.ContactForm5")} required name="message" />

          {status === "success" && <Alert severity="success">Your message has been sent. We will get back to you soon!</Alert>}
          {status === "error" && <Alert severity="error">Something went wrong — please try again or email us directly.</Alert>}

          <Button
            variant="contained"
            type="submit"
            size="large"
            disabled={status === "sending"}
            endIcon={status === "sending" ? <CircularProgress size={18} color="inherit" /> : <Send />}
            sx={{ alignSelf: { sm: "flex-start" }, minWidth: 180 }}
          >
            {t("ContactPage.ContactForm6")}
          </Button>
        </Box>
      </Grid>
    </Grid>
  );
}
