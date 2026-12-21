import { Box, Typography } from "@mui/material";
import logo from "./assets/logo.webp";

interface LoadingProps {
  message?: string;
}

const Loading = ({ message = "Getting things ready" }: LoadingProps) => (
  <Box
    role="status"
    aria-live="polite"
    aria-label={message}
    sx={{
      alignItems: "center",
      background:
        "radial-gradient(ellipse at 50% 42%, rgba(35, 115, 155, 0.18), transparent 58%), linear-gradient(145deg, #071722 0%, #0c2636 52%, #081923 100%)",
      color: "text.primary",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      minHeight: "100dvh",
      overflow: "hidden",
      position: "relative",
      width: "100%",
      "&::before, &::after": {
        border: "1px solid rgba(108, 197, 226, 0.12)",
        borderRadius: "50%",
        content: '""',
        height: { xs: "19rem", sm: "25rem" },
        left: "50%",
        position: "absolute",
        top: "44%",
        transform: "translate(-50%, -50%)",
        width: { xs: "19rem", sm: "25rem" },
      },
      "&::after": {
        height: { xs: "24rem", sm: "32rem" },
        width: { xs: "24rem", sm: "32rem" },
      },
    }}
  >
    <Box
      sx={{
        alignItems: "center",
        display: "flex",
        flexDirection: "column",
        gap: 3,
        position: "relative",
        zIndex: 1,
      }}
    >
      <Box
        aria-label="GeoCart Spatial Solutions"
        role="img"
        sx={{ alignItems: "center", display: "flex", gap: 1.5 }}
      >
        <Box
          component="img"
          src={logo}
          alt=""
          sx={{
            height: { xs: 64, sm: 80 },
            objectFit: "contain",
            width: { xs: 64, sm: 80 },
          }}
        />
        <Box sx={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
          <Typography
            component="span"
            sx={{
              color: "secondary.main",
              fontSize: { xs: "2rem", sm: "2.6rem" },
              fontWeight: 800,
              letterSpacing: "-0.04em",
            }}
          >
            Geo
            <Box component="span" sx={{ color: "primary.main" }}>
              Cart
            </Box>
          </Typography>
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
        </Box>
      </Box>

      <Box sx={{ alignItems: "center", display: "flex", flexDirection: "column", gap: 1 }}>
        <Typography
          component="p"
          sx={{
            color: "rgba(235, 247, 252, 0.9)",
            fontSize: { xs: "1rem", sm: "1.1rem" },
            fontWeight: 500,
            letterSpacing: "0.025em",
          }}
        >
          {message}
        </Typography>
        <Typography
          component="p"
          sx={{ color: "rgba(183, 211, 224, 0.65)", fontSize: "0.85rem" }}
        >
          Loading your GeoCart experience
        </Typography>
      </Box>

      <Box
        aria-hidden="true"
        sx={{
          alignItems: "center",
          display: "flex",
          gap: 1,
          height: "1.25rem",
        }}
      >
        {[0, 1, 2].map((dot) => (
          <Box
            key={dot}
            sx={{
              animation: "geocart-loading-pulse 1.1s ease-in-out infinite",
              animationDelay: `${dot * 0.18}s`,
              backgroundColor: dot === 1 ? "secondary.light" : "primary.light",
              borderRadius: "50%",
              height: "0.5rem",
              opacity: 0.4,
              width: "0.5rem",
              "@keyframes geocart-loading-pulse": {
                "0%, 60%, 100%": { opacity: 0.35, transform: "translateY(0)" },
                "30%": { opacity: 1, transform: "translateY(-5px)" },
              },
            }}
          />
        ))}
      </Box>
    </Box>
  </Box>
);

export default Loading;
