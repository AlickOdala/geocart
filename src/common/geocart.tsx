import React from "react";

import { IconButton, Typography } from "@mui/material";
import type { IconButtonProps } from "@mui/material";
import { useNavigate } from "react-router-dom";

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
    },
    cart: {
      fontSize: { xs: `${xs}em`, sm: `${sm}em` },
      fontWeight: "bolder",
      letterSpacing: "-0.02em",
      TextAlign: "center",
      color: "primary.main",
    },
  };
  return (
    <IconButton
      {...props}
      onClick={() => navigate("/")}
      className="border-sm h-[1.6em] aspect-[1/1] text-lg"
    >
      <Typography sx={sx.geo}>Geo</Typography>
      <Typography sx={sx.cart}>Cart</Typography>
    </IconButton>
  );
};

export default Geocart;
