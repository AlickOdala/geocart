import { IText, ITextIcon, IBgImage, ICard } from "../../../iui/i-material";
//import { motion } from "framer-motion";
import { useNavigate, useOutletContext } from "react-router-dom";
import { Insights, Map, Public, School } from "@mui/icons-material";
import { Box, Grid } from "@mui/material";

import bgimage from "../../../assets/webuse/african-american-woman-with-checkpoint-symbol.webp";
type Welcome = {
  heading: string;
  subhead: string;
};
type datasetProps = {
  welcome: Welcome;
  site: string;
};

type DatasetType = datasetProps;

const HelloPage = () => {
  const dataset: DatasetType = useOutletContext();
  const hello = dataset.welcome;
  const navigate = useNavigate();

  const { heading, subhead } = hello;
  const fontSize = { fontSize: { xs: "2em", sm: "4em" } };

  const CIA = [
    { label: "Reliable Spatial Insight", icon: <Insights sx={fontSize} /> },
    { label: "Publication Standard Maps", icon: <Map sx={fontSize} /> },
    { label: "GIS Training & Coaching", icon: <School sx={fontSize} /> },
    {
      label: "Local Knowledge, Global Standard",
      icon: <Public sx={fontSize} />,
    },
  ];

  return (
    <IBgImage
      img={bgimage}
      blur={0.2}
      sx={{ pb: { sm: "2em" } }}
      opacity={0.9}
      height="90%"
    >
      <Box className=" red" sx={{ height: "92dvh" }}>
        <Box
          component={Grid}
          container
          className=" px-4"
          spacing={2}
          sx={{ position: "absolute", bottom: { xs: "10%", sm: "2em" } }}
        >
          <Box
            component={Grid}
            size={{ xs: 12, sm: 8 }}
            className=""
            sx={{ minHeight: { xs: "60dvh" } }}
          >
            <Box className="red">
              <IText style="title" fx={2} color="secondary.main">
                Welcome!
              </IText>
              <IText style="caption" fx={1.5} color="secondary.main">
                To GeoCart Spatial Solutions, Feel Free!.
              </IText>
            </Box>
            <ICard
              className="gap-[1em] flex flex-col "
              sx={{
                //background: "transparent",
                border: "1px solid primary.main",
              }}
            >
              <Box className=" red">
                <IText style="title" smAlign="left" center color="primary.main">
                  {heading}
                </IText>
              </Box>
              <Box className=" red">
                <IText
                  smAlign="left"
                  center
                  sx={{
                    width: { sm: "70%" },
                  }}
                >
                  <Box
                    component="span"
                    sx={{ color: "primary.light", fontWeight: "bold" }}
                  >
                    {dataset.site}
                  </Box>
                  {subhead}
                </IText>
              </Box>
              <ITextIcon
                disableStyle
                bolder
                textcolor="white"
                onClick={() => navigate("/contact")}
              >
                Get Started
              </ITextIcon>
            </ICard>
          </Box>

          <Grid className="" size={{ xs: 12, sm: 4 }}>
            <Box
              className=" flex justify-between w-full "
              sx={{ position: { sm: "absolute" }, bottom: { sm: "10%" } }}
            >
              {CIA.map((item, i) => (
                <Box className=" h-[3em] sm:h-[4em] aspect-[1/1] sm:hidden">
                  {item.icon}
                </Box>
              ))}
            </Box>
          </Grid>
        </Box>
      </Box>
    </IBgImage>
  );
};

export default HelloPage;
