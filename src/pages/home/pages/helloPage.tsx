import React from "react";
import {
  IButton,
  IIcon,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import { motion } from "framer-motion";
import { useOutletContext } from "react-router-dom";
import { Insights, Map, Public, School } from "@mui/icons-material";
import { Box, Grid, Stack } from "@mui/material";

const HelloPage = () => {
  const dataset = useOutletContext() as any;
  const hello = dataset.welcome;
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
    <ISection
      disableStyle
      sx={{
        p: 0,
        height: "91vh",
        m: 0,
      }}
    >
      <Box
        className=" h-[92dvh] py-[0.5em] sm:py-[2em]"
        sx={{
          position: "relative",
          isolation: "isolate",
          zIdex: 1,
          "&::before": {
            content: '""',
            position: "absolute",
            zIndex: -1,
            backgroundImage: `url('/team/gab.jpg')`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            opacity: 0.4,

            top: 0,
            right: 0,
            width: { xs: "100%", sm: "60%" },
            height: { xs: "60%", sm: "100%" },
            bottom: { xs: "auto", sm: "auto" },
            left: { xs: 0, sm: "auto" },
            backgroundPosition: { xs: "center top", sm: "left top" },

            WebkitMaskImage: {
              xs: "linear-gradient(to bottom, black 20%, transparent 95%)",
              sm: "linear-gradient(to left, transparent 0%, black 0%, black 10%, transparent 50%)",
            },

            maskImage: {
              xs: "linear-gradient(to bottom, transparent 0%, black 50%, black 0%, transparent 100%)",
              sm: "linear-gradient(to left, transparent 0%, black 20%, black 0%, transparent 100%)",
            },
          },
        }}
      >
        <Grid container spacing={{ xs: 1, sm: 3 }}>
          <Grid size={{ xs: 12 }}>
            <Box
              className=" red p-[1em] sm:p-[2em] flex-col box-border gap-[1em] justify-between"
              sx={{
                gap: { xs: 1, sm: 2 },
                display: "flex",
                height: { xs: "75dvh", sm: "70dvh" },
                pt: { xs: "60%"},
              }}
            >
              <IText style="title" smAlign="left" center fx={1.3}>
                {heading}
              </IText>
              <IText
                smAlign="left"
                center
                sx={{
                  backdropFilter: "opacity(1) blur(5px)",
                  width: { sm: "60%" },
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
              <Stack
                className="h-[3em]"
                direction="row"
                spacing={{ xs: 2, sm: 4 }}
              >
                <IButton >Services</IButton>{" "}
                <ITextIcon bgcolor="transparent">Work</ITextIcon>
              </Stack>
            </Box>
          </Grid>
          <Grid>
            <Stack
              component={motion.div}
              className=" h-[fit]  content-border flex "
              direction="row"
              spacing={{ xs: 1, sm: 5 }}
              sx={{}}
            >
              {CIA.map((item, i) => (
                <Box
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
          </Grid>
        </Grid>
      </Box>
    </ISection>
  );
};

export default HelloPage;
