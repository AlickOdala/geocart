import { Box, CircularProgress, Typography } from "@mui/material";

const Loading = () => (
  <Box
    role="status"
    aria-live="polite"
    sx={{
      alignItems: "center",
      backgroundColor: "background.default",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      height: "100dvh",
      justifyContent: "center",
      width: "100%",
    }}
  >
    <CircularProgress aria-label="Loading" />
    <Typography color="text.secondary">Loading GeoCart...</Typography>
  </Box>
);

export default Loading;
