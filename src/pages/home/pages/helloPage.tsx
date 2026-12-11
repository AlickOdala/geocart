import { IText, ITextIcon, IBgImage, ICard } from "../../../iui/i-material";
import { motion } from "framer-motion";
import { useNavigate, useOutletContext } from "react-router-dom";
import { Insights, Map, Public, School } from "@mui/icons-material";
import { Box, Stack, Grid, Toolbar } from "@mui/material";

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
    <IBgImage img="/pcmap.webp" blur={0.5}>
      <Box className=" red h-[100dvh] px-[1em]">
        <Grid container className="" spacing={2}>
          <Grid className="" size={{ xs: 12, sm: 8 }}>
            <Box
              className=" flex flex-col gap-[1em] pt-[5em]"
              sx={{ minHeight: { xs: "60dvh" } }}
            >
              <Box className="red mb-[2em] ">
                <IText style="title" fx={2}>
                  Welcome!
                </IText>
                <IText style="caption" fx={1.5}>
                  To GeoCart Spatial Solutions, Feel Free!.
                </IText>
              </Box>
              <ICard
                className=" flex flex-col gap-[2em]"
                sx={{
                  background: "transparent",
                  border: "1px solid primary.main",
                  height: "",
                }}
                
              >
                <>
                  <Box className=" red">
                    <IText
                      style="title"
                      smAlign="left"
                      center
                      fx={1.3}
                      color="primary.main"
                    >
                      {heading}
                    </IText>
                  </Box>
                  <Box className=" red">
                    <IText
                      smAlign="left"
                      center
                      fm={1.8}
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
                </>
              </ICard>
            </Box>
          </Grid>
          <Grid className="" size={{ xs: 12, sm: 4 }}>
            <Box
              className=" red "
              sx={{
                height: { xs: "20dvh" },
                bottom: { sm: "6em" },
                position: { sm: "absolute" },
              }}
            >
              <Grid
                container
                spacing={{ xs: 1, sm: 5 }}
                sx={{ display: { sm: "" }, px: 2 }}
                className=""
              >
                {CIA.map((item, i) => (
                  <Box
                    component={Grid}
                    size={6}
                    key={i}
                    // component={motion.div}
                    className=" flex gap-[1em] items-center"
                    initial={{ x: "100%" }}
                    animate={{
                      x: [0, "-100%"],
                      transition: { repeat: Infinity, duration: 10 },
                    }}
                    //sx={{ width: { xs: "300px", sm: "30%" }, flexShrink: 0 }}
                  >
                    <Box className=" h-[3em] sm:h-[4em] aspect-[1/1]">
                      {item.icon}
                    </Box>
                    <Box>
                      <IText>{item.label}</IText>
                    </Box>
                  </Box>
                ))}
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </IBgImage>
  );
};

export default HelloPage;
