import { Button, type ButtonProps } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

interface CtaButtonProps extends Pick<ButtonProps, "color" | "variant" | "size" | "fullWidth" | "endIcon"> {
  to: string;
  children: React.ReactNode;
}

/** Call-to-action button that navigates via react-router. */
export default function CtaButton({ to, children, variant = "contained", ...rest }: CtaButtonProps) {
  return (
    <Button component={RouterLink} to={to} variant={variant} {...rest}>
      {children}
    </Button>
  );
}
