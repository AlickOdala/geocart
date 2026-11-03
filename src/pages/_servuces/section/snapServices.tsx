import React, { useRef } from "react";
import { Box, Stack } from "@mui/material";
import { Map, Insights, School } from "@mui/icons-material";
import { useNavigate, useOutletContext } from "react-router-dom";
import { ICard, IImage, IText, ITextIcon } from "../../../iui/i-material";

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
                    service
                      .slice(0, 2)
                      .map((item) => <IText center>{item} </IText>)
                  ) : (
                    <IText center>{service}</IText>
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

export default SnapService;
