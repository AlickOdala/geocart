import { Box, Grid } from "@mui/material";
import { IText, IBgImage } from "../../../iui/i-material";

interface aboutEntires {
  title: string;
  description: string;
  details: string;
  pages: string;
}

interface AboutTypes {
  dataset: aboutEntires;
}

const Hero = ({ dataset }: AboutTypes) => {
  const page = dataset.pages;
  const about = page.about;
  const goals = page.goals;

  const detail = about.details;
  const goalDetails = goals.details;
  const { desc } = goalDetails;

  console.log(desc);

  return (
    <IBgImage img="/pcmap.webp">
      <Box
        component={Grid}
        container
        className="pt-[1em] dbg red"
        sx={{ minHeight: "100vh", height: "100dvh" }}
      >
        <Grid size={{ xs: 12, sm: 8 }}>
          <Box className="dbg" sx={{ p: { xs: "1em" } }}>
            <Box
              className="dbg red h-full rounded-lg pt-4 px-4 "
              sx={{ minHeight: { xs: "50dvh" } }}
            >
              <IText style="title" color="primary.main">
                About US
              </IText>
              {detail.map((item, index) => (
                <IText key={index} style="caption" color="text.primary">
                  {item}
                </IText>
              ))}
            </Box>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }} sx={{ display: { sm: "none" } }}></Grid>
      </Box>
    </IBgImage>
  );
};

export default Hero;
/**
  * <Box className=" h-[92dvh] pt-[40%] sm:pt-[15%] flex flex-col gap-[3em] px-[1em]">
        <IText
          style="title"
          color="secondary.main"
          center
          smAlign="left"
          fx={1.3}
        >
          {about.title}
        </IText>
        <IText
          center
          smAlign="left"
          sx={{ width: { sm: "60%" } }}
          bold
          fx={1.1}
        >
          {about.description}
        </IText>
      </Box>
  */
