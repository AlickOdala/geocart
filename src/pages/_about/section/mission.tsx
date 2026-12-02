import { Box, Stack, Grid } from "@mui/material";
import { ISection, IText } from "../../../iui/i-material";
import { motion } from "framer-motion";

// One objective: an icon with a short label
type itemTypes = {
  icon: React.ReactElement;
  label: string;
};

interface missionProps {
  ambition: string;
  objectives: itemTypes[]; // was string, but it is a list
  overall_goal: string;
}

interface MissionType {
  mission: missionProps;
}

const Mission = ({ mission }: MissionType) => {
  const { ambition, objectives, overall_goal } = mission;

  return (
    <ISection>
      <>
        <Box className="flex flex-col justify-evenly items-center">
          <Grid container>
            <Grid size={12}>
              <IText style="title" center className="pb-[1em]">
                Our Goals & Mission
              </IText>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Box
                className=" h-full sm:pt-[40%] sm:gap-[4em] flex flex-col"
                sx={{ margin: "auto" }}
              >
                <IText center sx={{ width: { sm: "80%" }, mx: "10%" }} fm={1.5}>
                  <Box
                    component="span"
                    sx={{ fontWeight: "bold", color: "secondary.main" }}
                  >
                    Our Overall Goal
                  </Box>
                  -{overall_goal}
                </IText>
                <IText center sx={{ width: { sm: "80%" }, mx: "10%" }} fm={1.5}>
                  <Box
                    component="span"
                    sx={{ fontWeight: "bold", color: "secondary.main" }}
                  >
                    Our Ambition
                  </Box>
                  -is to {ambition}
                </IText>
              </Box>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Stack className=" flex-wrap gap-[1em] py-[3em]" direction="row">
                {objectives?.map((item, i) => (
                  <Box
                    // framer-motion takes plain numbers. `{ xs: -10 }` is
                    // MUI syntax, which it does not understand.
                    initial={{ x: -10 }}
                    whileInView={{ x: 0 }}
                    transition={{ delay: 0.3 * i, duration: 0.3 }}
                    viewport={{ once: true }}
                    component={motion.div}
                    key={i}
                    className=" flex gap-[1em] rounded-[1em] px-[1em] w-full sm:w-[32.3%]"
                    sx={{
                      flexShrink: 0,
                      bgcolor: "#65aec627",
                    }}
                  >
                    <Box
                      sx={{
                        height: { xs: "4em", sm: "6em" },
                        aspectRatio: 1 / 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Box className="flex items-center">
                      <IText className="w-fit" fx={1.3}>
                        {item.label}
                      </IText>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </>
    </ISection>
  );
};

export default Mission;
