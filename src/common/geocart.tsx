
import { IconButton, Typography, Box } from "@mui/material";
import type { IconButtonProps } from "@mui/material";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.webp";

export const GeocartBrand = ({ size = "normal" }: { size?: "normal" | "large" }) => (
  <Box
    aria-label="GeoCart Spatial Solutions"
    role="img"
    sx={{
      alignItems: "center",
      display: "flex",
      gap: size === "large" ? 1.5 : 0.75,
    }}
  >
    <Box
      component="img"
      src={logo}
      alt=""
      sx={{
        height: size === "large" ? { xs: 64, sm: 80 } : 32,
        width: size === "large" ? { xs: 64, sm: 80 } : 32,
        objectFit: "contain",
      }}
    />
    <Box sx={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
      <Typography
        component="span"
        sx={{
          color: "secondary.main",
          fontSize: size === "large" ? { xs: "2rem", sm: "2.6rem" } : "1rem",
          fontWeight: 800,
          letterSpacing: "-0.04em",
        }}
      >
        Geo
        <Box component="span" sx={{ color: "primary.main" }}>
          Cart
        </Box>
      </Typography>
      {size === "large" && (
        <Typography
          component="span"
          sx={{
            color: "rgba(213, 232, 241, 0.7)",
            fontSize: "0.68rem",
            letterSpacing: "0.18em",
            mt: 0.65,
            textTransform: "uppercase",
          }}
        >
          Spatial Solutions
        </Typography>
      )}
    </Box>
  </Box>
);

type textProps = IconButtonProps & {
  xs?: number;
  sm?: number;
};

const Geocart = ({ xs = 1, sm = 1.3, ...props }: textProps) => {
  const navigate = useNavigate();
  const sx = {
    geo: {
      fontSize: { xs: `${xs}em`, sm: `${sm}em` },
      fontWeight: "bolder",
      letterSpacing: "-0.02em",
      TextAlign: "center",
      color: "secondary.main",
      display: { xs: "none", sm: "block" },
    },
    cart: {
      fontSize: { xs: `${xs}em`, sm: `${sm}em` },
      fontWeight: "bolder",
      letterSpacing: "-0.02em",
      TextAlign: "center",
      color: "primary.main",
      display: { xs: "none", sm: "block" },
    },
  };
  return (
    <IconButton
      {...props}
      onClick={() => navigate("/")}
      className="border-sm h-[1.6em] aspect-[1/1] text-lg"
    >
      <Box className="h-[32px] aspect-[1/1] mr-[0.5em]" component="img" src={logo} />

        <Typography sx={sx.geo}>Geo</Typography>
      <Typography sx={sx.cart}>Cart</Typography>
      
    </IconButton>
  );
};

export default Geocart;
