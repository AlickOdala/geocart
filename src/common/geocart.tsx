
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

type TextProps = IconButtonProps & {
  xs?: number;
  sm?: number;
  showName?: boolean;
  hideNameOnMobile?: boolean;
};

const Geocart = ({
  xs = 1,
  sm = 1.3,
  showName = false,
  hideNameOnMobile = false,
  ...props
}: TextProps) => {
  const navigate = useNavigate();

  return (
    <IconButton
      {...props}
      aria-label="GeoCart home"
      onClick={() => navigate("/")}
      className={`items-center gap-[0.5em] text-lg ${props.className ?? ""}`}
      sx={[
        { minWidth: 0, p: 0.5 },
        ...(Array.isArray(props.sx) ? props.sx : props.sx ? [props.sx] : []),
      ]}
    >
      <Box
        component="img"
        src={logo}
        alt=""
        sx={{
          width: { xs: 32, sm: 36 },
          height: { xs: 32, sm: 36 },
          aspectRatio: "1 / 1",
          objectFit: "contain",
          flexShrink: 0,
        }}
      />
      {showName && (
        <Typography
          component="span"
          sx={{
            display: hideNameOnMobile
              ? { xs: "none", sm: "inline-flex" }
              : "inline-flex",
            fontSize: { xs: `${xs}em`, sm: `${sm}em` },
            fontWeight: "bolder",
            letterSpacing: "-0.02em",
            color: "secondary.main",
            whiteSpace: "nowrap",
          }}
        >
          Geo
          <Box component="span" sx={{ color: "primary.main" }}>
            Cart
          </Box>
        </Typography>
      )}
    </IconButton>
  );
};

export default Geocart;
