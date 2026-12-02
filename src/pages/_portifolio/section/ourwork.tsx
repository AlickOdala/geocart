import {
  ICard,
  IImage,
  ISection,
  IText,
  ITextIcon,
  IBgImage,
} from "../../../iui/i-material";
import { Box, Grid } from "@mui/material";

const OurWork = () => {
  return (
    <ISection title="Our Work">
      <Box className="flex flex-col gap-[2em]">
        <ICard className="h-[40dvh]">
          <IBgImage sx={{ height: "100%", display: "flex" }}>
            <Box sx={{ margin: "auto", width: "100%" }}>
              <IText style="title" center smAlign="left">
                Explore Our Work
              </IText>
              <IText center smAlign="left">
                Explore works that build a professional portfolio.
              </IText>
            </Box>
          </IBgImage>
        </ICard>

        <Box
          className=""
          sx={{
            display: "flex",
            flexShrink: 0,
            overflowX: "auto",
            scrollSnapType: "x mandatory", // was "mandatory", which is invalid CSS
            scrollBehavior: "smooth", // was "snapScrollBehaviour" (not a real property)
            gap: 2,
          }}
        >
          {[0, 1, 2].map((n) => (
            <ICard
              key={n}
              background="/sample/King1.webp"
              sx={{
                minHeight: { xs: "70dvh", sm: "85vh" },
                minWidth: { xs: "95%", sm: "80%" },
                // were "snapScrollAlign" and "snapScrollStop" (wrong names)
                scrollSnapAlign: "start",
                scrollSnapStop: "always",
              }}
            >
              <>
                <Grid container spacing={2}>
                  <Grid className="" size={12}>
                    <IText style="title" center>
                      Free Beginner's GIS Course
                    </IText>
                  </Grid>
                  <Grid className="" size={{ xs: 12, sm: 7 }}>
                    <IImage src="/sample/King1.webp" />
                  </Grid>
                  <Grid className="" size={{ xs: 12, sm: 5 }}>
                    <Box className=" red flex flex-col gap-[4em]">
                      <IText bold>Description</IText>
                      <ITextIcon disableStyle bolder textcolor="white">
                        View More
                      </ITextIcon>
                    </Box>
                  </Grid>
                </Grid>
              </>
            </ICard>
          ))}
        </Box>
        <ITextIcon bgcolor="secondary.main">Get Started</ITextIcon>
      </Box>
    </ISection>
  );
};

export default OurWork;
