import { IBgImage, IText, ITextIcon, ICard } from "../../../iui/i-material";
import { Box, Grid } from "@mui/material";
import bgimage from "../../../assets/webuse/oxamap.webp";
const HeroSection = ({
  data,
  setView,
}: {
  data: Record<string, any>;
  setView: () => void;
}) => {
  const home = data;
  console.log("hero", data);

  const { title, desc, cta } = home;

  return (
    <IBgImage img={bgimage} opacity={1} height="90%" top="auto" bottom={0}>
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
              <IText style="title" smAlign="left" fx={1.3} color="text.primary">
                {"GeoCart Spatial Solutions Services. Explore and Feel Free!"}
              </IText>
            </Box>
            <Box className=" gap-[1em] flex " component={ICard}>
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

export default HeroSection;
