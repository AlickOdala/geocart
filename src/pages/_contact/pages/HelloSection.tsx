import React from "react";
import { IBgImage, IForm, ISection, IText } from "../../../iui/i-material";
import { Box } from "@mui/material";

const HelloSection = () => {
  return (
    <Box>
      <IBgImage>
        <Box
          className="pt-[8em] flex flex-col gap-[4em]"
          sx={{ height: "70dvh", px: "2em" }}
        >
          <IText style="title">
            Get In Touch
          </IText>
          <IText className="sm:w-[70%]" center smAlign="left">
            We would love to hear from you whether its project inquirey,
            training request, or partnership opportunity.
          </IText>
        </Box>
      </IBgImage>
    </Box>
  );
};

export default HelloSection;
