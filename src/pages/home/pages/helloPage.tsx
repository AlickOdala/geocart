import { IText, ITextIcon, IBgImage } from "../../../iui/i-material";
import { motion } from "framer-motion";
import { useNavigate, useOutletContext } from "react-router-dom";
import { Insights, Map, Public, School } from "@mui/icons-material";
import { Box, Stack } from "@mui/material";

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
  const fontSize = { fontSize: { xs: "2.5em", sm: "4em" } };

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
    <IBgImage img="/pcmap.webp">
      <Box
        className=" h-[92dvh] pt-[30%] sm:pt-[15%] flex flex-col gap-[3em] px-[1em]"
        sx={{ justifyContent: "space-between" }}
      >
        <Box
          className=" h-[60%] flex flex-col grow"
          sx={{ justifyContent: "space-around" }}
        >
          <Box className="bdg red flex flex-col gap-[3em] py-[1em]">
            <IText
              style="title"
              smAlign="left"
              center
              fx={1.3}
              color="primary.main"
            >
              {heading}
            </IText>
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
          <Box
            className="pt-[4em]"
            sx={{
              display: "flex",
              justifyContent: { xs: "center", sm: "left" },
            }}
          >
            <ITextIcon
              disableStyle
              bolder
              textcolor="white"
              onClick={() => navigate("/contact")}
            >
              Get Started
            </ITextIcon>
          </Box>
        </Box>
        <Box className="">
          <Stack
            component={motion.div}
            className=" h-[fit]  content-border flex "
            direction="row"
            spacing={{ xs: 1, sm: 5 }}
            sx={{}}
          >
            {CIA.map((item, i) => (
              <Box
                key={i}
                component={motion.div}
                className=" flex gap-[1em] items-center"
                initial={{ x: "100%" }}
                animate={{
                  x: [0, "-100%"],
                  transition: { repeat: Infinity, duration: 10 },
                }}
                sx={{ width: { xs: "300px", sm: "30%" }, flexShrink: 0 }}
              >
                <Box className=" h-[3em] sm:h-[4em] aspect-[1/1]">
                  {item.icon}
                </Box>
                <Box>
                  <IText>{item.label}</IText>
                </Box>
              </Box>
            ))}
          </Stack>
        </Box>
      </Box>
    </IBgImage>
  );
};

export default HelloPage;
