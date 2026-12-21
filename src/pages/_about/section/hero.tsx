import { IBgImage, IText, ITextIcon, ICard } from "../../../iui/i-material";
import { Box, Grid } from "@mui/material";
import bgimage from "../../../assets/webuse/travel-composition-with-blank-notebook-others-decorative-objects.webp";

const Hero = ({
  data,
  setView,
}: {
  data: Record<string, any>;
  setView: () => void;
}) => {
  const home = data.home;

  const { title, desc, cta } = home;

  return (
    <IBgImage img={bgimage} opacity={0.5} bottom={0} height="90%" blur={1} top={"auto"}>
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
            <Box className="sm:w-[65%] py-[1em]">
              <IText style="title" smAlign="left" fx={1.3} color="text.primary">
                {"GeoCart Spatial Solutions Services. Explore and Feel Free!"}
              </IText>
            </Box>
            <Box className="sm:w-[65%] gap-[1em] flex " component={ICard}>
              <IText
                style="title"
                smAlign="left"
                fx={1.3}
                color="secondary.main"
              >
                {title}
              </IText>
              <IText sx={{ width: { sm: "60%" } }} smAlign="left" bold fx={1.2}>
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

export default Hero;
