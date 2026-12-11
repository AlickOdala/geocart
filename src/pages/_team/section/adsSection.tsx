import {
  ICard,
  IProfile,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import { Box, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import type { Member } from "./bio";

interface AdsProps {
  team: Member[]; // was a single teamItem, but it is a list
  dataset: Record<string, any>;
}

const AdsSection = ({ team, dataset }: AdsProps) => {
  const navigate = useNavigate();
  const { title, desc, cta } = dataset.home;

  return (
    <ISection title="Our Team">
      <Box className=" flex flex-col gap-[2em]">
        <Box className=" flex flex-col gap-[2em]">
          <IText style="title" center smAlign="left">
            {title}
          </IText>
          <IText center smAlign="left">
            {desc}
          </IText>
        </Box>

        <Grid container className=" red" spacing={4}>
          {team.map((member) => {
            const { name, role, img } = member;
            return (
              <Grid key={name} size={{ xs: 12, sm: 4 }} className="">
                <IProfile style="card" name={name} role={role} img={img} />
              </Grid>
            );
          })}
        </Grid>
        <ICard>
          <>
            <IText>Learn More About Our Team.</IText>
            <ITextIcon onClick={() => navigate("/team")}>
              Explore More
            </ITextIcon>
          </>
        </ICard>
      </Box>
    </ISection>
  );
};

export default AdsSection;
