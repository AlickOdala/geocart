import { Box, Grid } from "@mui/material";
import {
  ICard,
  IImage,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import { Handshake, Insights, Public, School } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import type { Member as MemberType } from "./bio";

interface MemberProps {
  list: MemberType[]; // was string, but it is a list of members
}

const Member = ({ list }: MemberProps) => {
  const navigate = useNavigate();

  const size = {
    fontSize: { xs: "3em", sm: "3.5em" },
  };
  const teamValues = [
    { label: "Collaboration", icon: <Handshake sx={size} /> },
    { label: "Evidence Based Analysis", icon: <Insights sx={size} /> },
    { label: "Local Knowledge to Global Standard", icon: <Public sx={size} /> },
    { label: "Capacity Building", icon: <School sx={size} /> },
  ];

  return (
    <ISection title="Team Members">
      <>
        <IText style="title">Team Members</IText>

        {/* 1 card per row on phones, 2 on tablets, 3 on desktop */}
        <Grid container spacing={3}>
          {list.map((member) => {
            const { name, role, img } = member;
            return (
              <Grid key={name} size={{ xs: 12, sm: 6, md: 4 }}>
                {/* Every card is as tall as the tallest one in its row */}
                <ICard
                  sx={{
                    m: 0,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Box className="flex flex-col gap-[1em] h-full">
                    {/* Square photo, cropped from the top so faces stay in view */}
                    <IImage src={img} disableClick />

                    <Box className="flex flex-col grow">
                      {/* Smaller title: the default is far too big for a
                          card that is only a third of the screen wide */}
                      <IText style="title" fx={1.1} fm={1.8}>
                        {name}
                      </IText>
                      <IText
                        style="caption"
                        fx={1}
                        fm={1}
                        color="primary.light"
                      >
                        Member's Role
                      </IText>
                      <IText bold fx={1.1} fm={1.1}>
                        {role}
                      </IText>
                    </Box>

                    {/* ITextIcon uses `textcolor`, not `color` */}
                    <Box>
                      <ITextIcon
                        onClick={() =>
                          navigate(`/team/${encodeURIComponent(name)}`)
                        }
                        bgcolor="transparent"
                        textcolor="primary.light"
                      >
                        View Bio
                      </ITextIcon>
                    </Box>
                  </Box>
                </ICard>
              </Grid>
            );
          })}
        </Grid>

        {/* Values: no forced 80dvh height, so no big empty gap */}
        <ICard>
          <>
            <IText style="title" fx={1.1} fm={2} className="py-4">
              Our Team Values
            </IText>
            <Grid container spacing={3}>
              {teamValues.map((vars) => (
                <Grid key={vars.label} size={{ xs: 12, sm: 6 }}>
                  <Box className="flex gap-[1.2em] items-center">
                    <Box className="w-[4em] shrink-0 aspect-[1/1] flex justify-center items-center">
                      {vars.icon}
                    </Box>
                    <IText bold fm={1.3}>
                      {vars.label}
                    </IText>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </>
        </ICard>

        <Box className="flex flex-col items-center gap-[1em] pb-[2em]">
          <IText style="title" fx={1.1} fm={2} center>
            Work With Us!
          </IText>
          <ITextIcon>Contact Our Team</ITextIcon>
        </Box>
      </>
    </ISection>
  );
};

export default Member;
