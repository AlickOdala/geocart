import React from "react";
import { Box, Stack, Grid } from "@mui/material";
import { ISection, IText, ICard } from "../../../iui/i-material";
import { motion } from "framer-motion";

const Mission = ({ mission }: { mission: string }) => {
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
            <Grid size={{ xs: 12 }} className={{ height: { sm: "80%" } }}>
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
                {objectives?.map((item: string, i: number) => (
                  <Box
                    initial={{ x: { xs: -10 } }}
                    whileInView={{ x: 0 }}
                    transition={{ delay: 0.3 * i, duration: 0.3 }}
                    viewport={{ once: true }}
                    component={motion.div}
                    key={i}
                    className=" flex gap-[1em] rounded-[1em] px-[1em]"
                    sx={{
                      width: { xs: "100%", sm: "32.3%" },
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
