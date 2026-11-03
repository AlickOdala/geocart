import React from "react";
import { ICard, IImage, ISection, IText } from "../../../iui/i-material";
import { Box, Grid } from "@mui/material";
import Purposecomp from "../purposecomp";

const AdsSection = () => {
  return (
    <ISection title="Why Choose Us">
      <>
        <Purposecomp />
        <Box className="">
          <IText style="title" center smAlign="left">
            Our Cliant Testimonial
          </IText>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 4 }}>
              <ICard>
                <>
                  <IImage />
                  <IText> Cliant Name</IText>
                  <IText>Cliant Message</IText>
                </>
              </ICard>
            </Grid>
          </Grid>
        </Box>
      </>
    </ISection>
  );
};

export default AdsSection;
