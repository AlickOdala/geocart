import React from "react";
import {
  ICard,
  IIcon,
  IImage,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import { Box, Grid, Stack } from "@mui/material";
import { Map, Public, School } from "@mui/icons-material";

interface OurworkProps {
  ads: boolean;
}

IText;
const OurWork = () => {
  return (
    <ISection title="Our Work">
      <Box className="flex flex-col gap-[4em]">
        <ICard className="h-[40dvh]">
          <>
            <IText style="title" center smAlign="left">
              Explore Our Work
            </IText>
          </>
        </ICard>
        <Box
          className=""
          sx={{
            display: "flex",
            flexShrink: 0,
            overflowX: "auto",
            scrollSnapType: "mandatory",
            snapScrollBehaviour: "smooth",
            gap: 2,
            
          }}
        >
          {[2, 2, 2].map((item) => (
            <ICard
              background="/sample/King1.jpg"
              sx={{
                minHeight: { xs: "70dvh", sm: "85vh" },
                minWidth: { xs: "95%", sm: "80%" },
                snapScrollAlign: "start",
                snapScrollStop: "always",
              }}
            >
              <>
                <Grid container spacing={2}>
                  <Grid className="" size={12}>
                    <IText style="title" center >
                      Free Beginner's GIS Course
                    </IText>
                  </Grid>
                  <Grid className="" size={{ xs: 12, sm: 7 }}>
                    <IImage src="/sample/King1.jpg" />
                  </Grid>
                  <Grid className="" size={{ xs: 12, sm: 5 }}>
                    <Box className=" red flex flex-col gap-[4em]">
                      <IText bold>{"Descriptione"}</IText>
                      <ITextIcon>View More</ITextIcon>
                    </Box>
                  </Grid>
                </Grid>
              </>
            </ICard>
          ))}
        </Box>
        <ITextIcon>Get Started</ITextIcon>
      </Box>
    </ISection>
  );
};

export default OurWork;

/**
 *  
              <Box className="">
                <School />
              </Box>

              
             
              
 */
