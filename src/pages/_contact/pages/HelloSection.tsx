import { IBgImage, ICard, IText, ITextIcon } from "../../../iui/i-material";
import { Box, Grid } from "@mui/material";
import bgIamge from "../../../assets/webuse/travel-composition-with-blank-notebook-others-decorative-objects.webp";

const HelloSection = ({
  data,
  setView,
}: {
  data: Record<string, any>;
  setView: () => void;
}) => {
  const home = data.home;

  const { title, desc, cta } = home;

  return (
    <IBgImage img={bgIamge} opacity={1} height="80%" bottom="10%" top="auto">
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
            className=" red w-full min:h-[40dvh] "
            sx={{ position: "absolute", bottom: { xs: "20%", sm: "0" } }}
          >
            <Box className=" py-[1em] sm:w-[60%]">
              <IText style="title" smAlign="left" fx={1.3} color="text.primary">
                {"GeoCart Spatial Solutions Services. Explore and Feel Free!"}
              </IText>
            </Box>
            <Box className="sm:w-[60%] gap-[1em] flex " component={ICard}>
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

export default HelloSection;
