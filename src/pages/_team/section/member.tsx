import React from "react";
import { Box, Grid } from "@mui/material";
import {
  ICard,
  IImage,
  IProfile,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import { Handshake, Insights, Public, School } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

interface MemberProps {
  list: string;
}

const Member = ({ list }: MemberProps) => {
  const navigate = useNavigate();

  const size = {
    fontSize: { xs: "3em", sm: "4em" },
  };
  const teamValues = [
    { label: "Collaboration", icon: <Handshake sx={size} /> },
    { label: "Evidance Based Anlysis", icon: <Insights sx={size} /> },
    { label: "Local Knowledge to Global Standard", icon: <Public sx={size} /> },
    { label: "Capacity Building", icon: <School sx={size} /> },
  ];

  return (
    <ISection title="Team Members">
      <>
        <IText style="title">Team Members</IText>
        <Grid container spacing={3}>
          {list.map((member) => {
            const { name, role, img } = member;
            return (
              <Grid size={{ xs: 12, sm: 4 }}>
                <ICard>
                  <Box>
                    <IText
                      style="title"
                      sx={{ height: "2em" }}
                    >
                      {name}
                    </IText>
                    <IImage src={img} />
                    <IText className="pt-[1em]">Member's Role</IText>
                    <IText bold sx={{ height: "3em" }}>
                      {role}
                    </IText>

                    <ITextIcon
                      onClick={() => navigate(`/team/${name}`)}
                      bgcolor="ransparent"
                      color="primary.light"
                    >
                      View Bio
                    </ITextIcon>
                  </Box>
                </ICard>
              </Grid>
            )
          })}
        </Grid>
        <Box className=" flex flex-col h-[80dvh] justify-between pb-[2em]">
          <ICard>
            <>
              <IText style="title" className="py-4">
                Our Team Values
              </IText>
              <Grid container spacing={2}>
                {teamValues.map((vars) => (
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Box className=" red flex gap-[2em]">
                      <Box className=" w-[4em] aspect-[1/1] flex justify-center items-center">
                        {vars.icon}
                      </Box>
                      <Box className=" flex flex-wrap w-[80%] align-center">
                        <IText  bold>
                          {vars.label}
                        </IText>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </>
          </ICard>

          <Box className=" flex flex-col gap-[2em]">
            <IText style="title">Work With Us!</IText>
            <ITextIcon>Contact Our Team</ITextIcon>
          </Box>
        </Box>
      </>
    </ISection>
  )
};

export default Member;
