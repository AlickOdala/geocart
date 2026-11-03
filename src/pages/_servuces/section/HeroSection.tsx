import React from "react";
import { IBgImage, IText, ITextIcon } from "../../../iui/i-material";
import { Box } from "@mui/material";

const HeroSection = () => {
  return (
    <IBgImage img="/manmap.webp" height="100%">
      <Box
        className="  h-[90dvh] px-[2em] flex flex-col "
        sx={{
          justifyContent: "space-arround",
          pt: { xs: "40%", sm: "20%" },
          gap: "4em",
        }}
      >
        <Box className="  flex flex-col gap-[2em]">
          <IText
            style="title"
            center
            smAlign="left"
            fx={1.3}
            color="secondary.main"
          >
            Explore Our Services
          </IText>
          <IText
            sx={{ width: { sm: "60%" } }}
            center
            smAlign="left"
            bold
            fx={1.2}
          >
            Geocart Spatial Solutions services provided by professionals in
            Geospatial analysis, cartography and in GIS.{" "}
          </IText>
        </Box>

        <Box className="">
          <ITextIcon bgcolor="secondary.main" color="secondary.contrastText">
            Request Services
          </ITextIcon>
        </Box>
      </Box>
    </IBgImage>
  );
};

export default HeroSection;
