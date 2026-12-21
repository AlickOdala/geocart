;
import { Box } from "@mui/material";
import { IBgImage, ICard, IText } from "../../../iui/i-material";
import teamBackground from "../../../assets/webuse/active-lifestyle-travel-tourism-cheerful-fashionable-young-dark-skinned-traveler-with-backpack-holding-map-feeling-excited-about-road-trip-mountain-area-standing-nature-surroundings.webp";

const HeroSection = () => {
  return (
    <IBgImage img={teamBackground}>
      <Box
        className=" pt-[8em] px-[2em] flex flex-col justify-between"
        sx={{ minHeight: { xs: "90dvh" } }}
      >
        <Box className=" flex flex-col gap-[4em] ">
          <IText style="title" >
            Meet Our Team
          </IText>
          <IText sx={{ width: { sm: "70%" } }} >
            The people behind GeoCart Spatial Solutions-combining geospatial
            expertise with research and field experience.
          </IText>
        </Box>

        <ICard>
          <>
            <IText>Introducing Our Team</IText>
            <IText >
              GeoCart Spatial Solutions brings together specialist in geospatial
              analysis, cartography and GIS training. Our team ensures every map
              and analysis meets international publication standard while
              building local capacity.
            </IText>
          </>
        </ICard>
      </Box>
    </IBgImage>
  );
};

export default HeroSection;
