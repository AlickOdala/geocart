import React, { useEffect, useRef } from "react";
import {
  IButton,
  ICard,
  IImage,
  ISection,
  IText,
  ITextIcon,
} from "../iui/i-material";
import { Box, Grid, Stack } from "@mui/material";
import { useNavigate, useOutletContext } from "react-router-dom";


import Purposecomp from "./_whyUs/purposecomp";

interface AboutProps {
  ads?: boolean;
}

const About = ({ ads }: AboutProps) => {
  const dataset = useOutletContext() as any;
  const navigate = useNavigate();

  const title = ads && "About Us";

  const { about } = dataset.pages;
  const page = dataset.pages;

  const goals = page.goals;
  const audience = about.audience;
  const whyUs = page.why_choose_us;

  const addtext = {
    text1:
      "You geospatial analysis and cartography partner in Malawi and abroad.",
  };

  const listToAud = [
    {
      label: audience[0],
      icon: <Biotech sx={{ fontSize: { xs: "4em", sm: "5em" } }} />,
    },
    {
      label: audience[1],
      icon: <VolunteerActivism sx={{ fontSize: { xs: "4em", sm: "5em" } }} />,
    },
    {
      label: audience[2],
      icon: <AccountBalance sx={{ fontSize: { xs: "4em", sm: "5em" } }} />,
    },
    {
      label: audience[3],
      icon: <Business sx={{ fontSize: { xs: "4em", sm: "5em" } }} />,
    },
  ];

  const size = {
    fontSize: { xs: "3em", sm: "4em" },
    color: "#f5f5f57c",
  };

  const objectives = goals.objectives;
  const inGoal = [
    { label: objectives[0], icon: <Insights sx={size} /> },
    { label: objectives[1], icon: <Map sx={size} /> },
    { label: objectives[2], icon: <School sx={size} /> },
    { label: objectives[3], icon: <Science sx={size} /> },
    { label: objectives[4], icon: <Troubleshoot sx={size} /> },
    { label: objectives[5], icon: <VerifiedUser sx={size} /> },
    { label: objectives[5], icon: <EmojiEvents sx={size} /> },
  ];

  return (
    <>
      <ISection disableStyle sx={{ pt: 0, mt: 0 }}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12 }}>
            <Box
              className=" flex-col justify-center gap-[5em] sm:pt-[8em] h-[60dvh] pt-[20%]"
              sx={{}}
            >
              <IText style="title"  color="primary.light">
                {about.title}
              </IText>
              <Box className=" mt-[5em]">
                <IText
                  className=""
                  center
                  smAlign="left"
                  sx={{ width: { sm: "60%" } }}
                >
                  {addtext.text1}
                </IText>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </ISection>
      <ISection disableStyle>
        <>
          {/**Ho are We */}
          <Box className="  sm:h-[80dvh]">
            <IText style="title" center>
              Who We Are
            </IText>
            <IText
              center
 
              sx={{ width: { sm: "80%" }, margin: "auto" }}
            >
              {about.description}
            </IText>
            <Box className=" sm:mt-[8em]">
              <IText
                center
                bold
                sx={{ width: { sm: "80%" }, margin: "auto" }}
              >
                Our Audience
              </IText>
              <Stack
                className=""
                direction={"row"}
                sx={{ flexWrap: "wrap", justifyContent: "center", gap: "1em" }}
              >
                {listToAud.map((item, i) => (
                  <ICard
                  key={i}
                    className="flex justify-center"
                    sx={{
                      aspectRatio: 1 / 1,
                      width: { xs: 150, sm: 200 },
                      p: 1,
                    }}
                  >
                    <>
                      <Box className=" flex items-center flex-col">
                        {item.icon}
                        <IText center>{item.label}</IText>
                      </Box>
                    </>
                  </ICard>
                ))}
              </Stack>
            </Box>
          </Box>

          {/** Mission */}
          <ISection>
            <>
              <Box className="flex flex-col justify-evenly items-center">
                <IText style="title"  center>
                  Our Goals & Mission
                </IText>
                <IText center  sx={{ width: { sm: "80%" }, mx: "10%" }}>
                  {goals.overall_goal}
                </IText>
              </Box>
            </>
          </ISection>

          {/**Goal */}
          <ICard sx={{ mx: { sm: "8em" } }}>
            <Stack spacing={2}>
              {inGoal?.map((item: string, i: number) => (
                <Box key={i} className=" flex gap-[1em]">
                  <Box
                    sx={{
                      height: { xs: "4em", sm: "6em" },
                      aspectRatio: 1 / 1,
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Box className="">
                    <IText  className="w-fit">
                      {item.label}
                    </IText>
                  </Box>
                </Box>
              ))}
            </Stack>
          </ICard>
          <SnapService />
          {/**Why Use */}
          <Purposecomp />
        </>
      </ISection>
    </>
  );
};

const SnapService = () => {
  const scrollRef = useRef(null);
  const dataset = useOutletContext() as any;
  const navigate = useNavigate();

  type ListProp = {
    label: string;
    service: string;
    icon: React.ReactNode;
    img: string;
  };

  const service = dataset.pages.services;

  const iconSize = {
    fontSize: { xs: "4em" },
  };
  const list: ListProp = [
    {
      label: "Geospatial Analysis",
      service: service[0],
      img: "/sample/Malingunde.jpeg",
      icon: <Insights sx={iconSize} />,
    },
    {
      label: "Cartography",
      service: service[1],
      img: "/sample/Fikira Geo.png",
      icon: <Map sx={iconSize} />,
    },
    {
      label: "GIS Training",
      service: service[2],
      img: "",
      icon: <School sx={iconSize} />,
    },
  ];

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -350 : 350,
        behavior: "smooth",
      });
    }
  };
  return (
    <Box className=" h-[100dvh] flex flex-col justify-between">
      <Box className=" flex flex-col gap-[2em] py-[2em]">
        <IText style="title" center>
          Our Services SnapShot
        </IText>
        <IText center sx={{ width: { sm: "center" }, mx: "10%" }}>
          Explore services that supports professionals, NGOs, Government-related
          programs and Private sectors in decision making and and accademic
          success.
        </IText>
      </Box>

      <Stack
        ref={scrollRef}
        direction="row"
        spacing={2}
        sx={{
          overflowX: "auto",
          scrollSnapType: "mandatory",
          scrollBehavior: "smooth",
          pb: 2,
          px: 2,
        }}
      >
        {list.map((item) => {
          const { label, service, img, icon } = item;
          return (
            <ICard
              className="relative box-border"
              sx={{
                scrollSnapAlign: "start",
                scrollSnapStop: "always",
                minWidth: { xs: 340, sm: "80%" },
                maxnWidth: { xs: 330, sm: "80%" },
                height: "70dvh",
                //flex: "0 0 auto",
                display: "flex",
                flexFlow: "column",
                justifyContent: "space-between",
                flexShrink: 0,
                overflow: "hidden !important",
                position: "relative !important",
                boxSizing: "border-box !important",
              }}
            >
              <>
                <Box>
                  <ITextIcon
                    sx={{
                      borderRadius: "50px",
                      border: "1px solid #0680b096",
                      height: "2em",
                      bgcolor: "background.paper",
                    }}
                    disableStyle
                    textSx={{ p: 0 }}
                  >
                    {label}
                  </ITextIcon>
                </Box>

                <Box className="flex items-center justify-center">
                  {icon ?? ""}
                </Box>
                <Box>
                  {typeof service == "object" ? (
                    service.slice(0, 2).map((item) => (
                      <IText center>
                        {item}{" "}
                      </IText>
                    ))
                  ) : (
                    <IText center>
                      {service}
                    </IText>
                  )}
                </Box>
                <Box className=" w-full relative overflow-hidden">
                  <IImage src={img} disableClick />
                </Box>
              </>
            </ICard>
          );
        })}
      </Stack>
    </Box>
  );
};

export default About;
