import React, { useState, type Dispatch, SetStateAction } from "react";
import { Box, Grid } from "@mui/material";
import {
  IIcon,
  IImage,
  IProfile,
  ISection,
  IText,
} from "../../../iui/i-material";
import { Close } from "@mui/icons-material";
import { motion } from "framer-motion";

interface BioProps {
  members: string;
  memberIn: string;
  setMember: Dispatch<SetStateAction<string>>;
}

const BioSection = ({ members, memberIn, setMember }: BioProps) => {
  const [memberName, setMemberName] = useState(memberIn ?? "");

  let toView = "";
  if (members !== "") {
    toView = members.find((member) => member?.name == memberName);
  }

  const { name, roel, skills, education, experience, contribution, img } =
    toView;

  return (
    <>
      <Box className="px-[1em] pb-[4em]" sx={{ minHeight: "92dvh" }}>
        <Box className="pt-[1em] flex justify-right items-right">
          <IIcon
            onClick={() => setMember("")}
            className="w-fit flex offset-right"
          >
            <Close />
          </IIcon>
        </Box>

        <Box component={motion.div} className="pt-[2em]" layout>
          <IText sx={{ height: "2em" }}  style="title">
            Biography
          </IText>
          <Box
            className=""
            component={motion.div}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Grid container spacing={2}>
              <>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Box
                    className="p-[1em] flex flex-col gap-4 rounded-[1em]"
                    sx={{ bgcolor: "#9595951e" }}
                  >
                    <IImage src={img} />
                    <Box className="">
                      <IText style="title">
                        {name}
                      </IText>
                    </Box>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 8 }}>
                  <Box className=" flex flex-col gap-[1em]">
                    <IText>Bio Summary</IText>

                    {toView !== "" &&
                      Object.entries(toView).map(([key, value], i: number) => {
                        if ((key !== "name") & (key !== "img"))
                          return (
                            <Grid container key={i}>
                              <Grid size={12}>
                                <Box
                                  className="rounded-full px-4"
                                  sx={{ bgcolor: "#9595951e" }}
                                >
                                  <IText bold>
                                    {key.toUpperCase()}
                                  </IText>
                                </Box>
                              </Grid>
                              <Grid size={12}>
                                <Box component="ul" className=" red">
                                  {typeof value == "object" ? (
                                    value.map((val) => (
                                      <Box className=" pl-4" component="li">
                                        <IText>{val}</IText>
                                      </Box>
                                    ))
                                  ) : (
                                    <Box component="li" className="pl-4">
                                      <IText>{value}</IText>
                                    </Box>
                                  )}
                                </Box>
                              </Grid>
                            </Grid>
                          )
                      })}
                  </Box>
                </Grid>
              </>
            </Grid>
          </Box>
        </Box>
      </Box>
      <ISection title="More Members">
        <Box className="  flex flex-col gap-[1em]">
          <IText style="title"> View More Mebers</IText>
          <IText>Click the Card to view</IText>
          <Grid container className="" spacing={4}>
            {members.map((key, i) => {
              if (key.name !== memberName)
                return (
                  <Grid key={`${key + i}`} className="" size={{ xs: 12 }}>
                    <Box className=" sm:w-[40%]">
                      <IProfile
                        img={key.img}
                        role={key.role}
                        name={key.name}
                        setMember={setMemberName}
                      />
                    </Box>
                  </Grid>
                )
            })}
          </Grid>
        </Box>
      </ISection>
    </>
  )
};

export default BioSection;
