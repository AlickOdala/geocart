import React from "react";
import {
  ICard,
  IProfile,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import { Box, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";

type teamItem = {
  name: string;
  role: string;
  skills: string;
  education: string;
  eperience: string;
};

interface AdsProps {
  team: teamItem;
}

const AdsSection = ({ team }: AdsProps) => {
  const navigate = useNavigate();

  return (
    <ISection title="Out Team">
      <Box className=" flex flex-col gap-[2em]">
        <IText style="title">Meet Out Team</IText>
        <Grid container className=" red" spacing={4}>
          {team.map((member: teamItem) => {
            const { name, role, img } = member;
            return (
              <Grid size={{ xs: 12, sm: 4 }} className="">
                <IProfile style="card" name={name} role={role} img={img} />
              </Grid>
            )
          })}
        </Grid>
        <ICard>
          <>
            <IText >Learn More About Our Team.</IText>
            <ITextIcon onClick={() => navigate("/team")}>
              Explore More
            </ITextIcon>
          </>
        </ICard>
      </Box>
    </ISection>
  )
};

export default AdsSection;


