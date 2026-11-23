import React from "react";
import { AdsCard, ISection, IText, ITextIcon } from "../../../iui/i-material";
import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

type itemType = {
  label: string;
  service: string;
  img: string;
};

type ListType = string[];

interface AdsProps {
  list: ListType;
}

const AdsSection = ({ list }: itemType) => {
  const navigate = useNavigate();
  const color = "text.primary";

  return (
    <ISection title="Our Service">
      <>
        <Box className=" flex flex-col gap-[2em]">
          <IText style="title" color={color} center smAlign="left">
            Explore Our Services
          </IText>
          <IText color={color} center smAlign="left">
            Here are our services that helps in decision making and publication
            leady.
          </IText>
        </Box>
        <AdsCard list={list} disableTyle />
        <Box className="">
          <ITextIcon
            onClick={() => navigate("service")}
            sx={{ borderRadius: "50px" }}
          >
            View More
          </ITextIcon>
        </Box>
      </>
    </ISection>
  );
};

export default AdsSection;
//
