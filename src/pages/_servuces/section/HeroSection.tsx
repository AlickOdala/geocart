import { IBgImage, IText, ITextIcon, ICard } from "../../../iui/i-material";
import { Box, Grid } from "@mui/material";
import bgImage from "../../../assets/webuse/travel-set-with-magnifying-glass-map.webp";

const HeroSection = ({
  data,
  setView,
}: {
  data: Record<string, any>;
  setView: () => void;
}) => {
  const home = data.home;

  const { title, desc, cta } = home;

  return (
    <IBgImage img={bgImage} opacity={0.5} bottom={0} top={"auto"} height="90%">
      <Box
        component={Grid}
        container
        className="  h-[90dvh] px-[2em] flex flex-col pt-[1em]"
        sx={{
          justifyContent: "space-arround",
          //pt: { xs: "40%", sm: "20%" },
          gap: "4em",
        }}
      >
        <Grid className="" size={{ xs: 12 }}>
          <Box
            className=" red w-full min:h-[40dvh]"
            sx={{ position: "absolute", bottom: "5%" }}
          >
            <Box className=" py-[1em]">
              <IText
                style="title"
                smAlign="left"
                fx={1.3}
                color="text.primary"
                className="sm:w-[70%]"
              >
                {"GeoCart Spatial Solutions Services. Explore and Feel Free!"}
              </IText>
            </Box>
            <Box className=" gap-[1em] flex sm:w-[60%] " component={ICard}>
              <IText
                style="title"
                smAlign="left"
                fx={1.3}
                color="secondary.main"
              >
                {title}
              </IText>
              <IText sx={{}} smAlign="left" bold fx={1.2}>
                {desc}
              </IText>
              <Box className="">
                <ITextIcon
                  disableStyle
                  textcolor="primary.main"
                  bolder
                  onClick={() => setView()}
                >
                  {cta}
                </ITextIcon>
              </Box>
            </Box>
          </Box>
        </Grid>
      </Box>
    </IBgImage>
  );
};

export default HeroSection;
