import { useRef, useState } from "react";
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

// One team member. Extra fields (education, experience, ...) are strings
// or lists of strings, which is how the bio page renders them.
export type Member = {
  name: string;
  role?: string; // was "roel" (typo)
  img?: string;
  skills?: string[];
  education?: string[];
  experience?: string[];
  contribution?: string[];
  [key: string]: string | string[] | undefined;
};

interface BioProps {
  members: Member[]; // was string
  memberIn: string;
  setMember: (name: string) => void;
}

const BioSection = ({ members, memberIn, setMember }: BioProps) => {
  const [memberName, setMemberName] = useState(memberIn ?? "");

  // Points at the top of the bio section so we can scroll back to it
  const topRef = useRef<HTMLDivElement>(null);

  // Switch to the clicked member, then scroll up to their bio
  const handleSelectMember = (name: string) => {
    setMemberName(name);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // `find` returns undefined when nothing matches, so handle that case
  // instead of destructuring it (which would crash the page).
  const toView = members.find((member) => member?.name === memberName);

  const name = toView?.name;
  const img = toView?.img;

  // Fields shown in the bio list (everything except name and img)
  const details = toView
    ? Object.entries(toView).filter(
        ([key, value]) =>
          key !== "name" && key !== "img" && value !== undefined,
      )
    : [];

  const otherMembers = members.filter((member) => member.name !== memberName);

  return (
    <>
      <Box
        ref={topRef}
        className="px-[1em] pb-[4em]"
        sx={{ minHeight: "92dvh", scrollMarginTop: "1em" }}
      >
        <Box className="pt-[1em] flex justify-right items-right">
          <IIcon
            onClick={() => setMember("")}
            className="w-fit flex offset-right"
          >
            <Close />
          </IIcon>
        </Box>

        <Box component={motion.div} className="pt-[2em]" layout>
          <IText sx={{ height: "2em" }} style="title">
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
              <Grid size={{ xs: 12, sm: 4 }}>
                <Box
                  className="p-[1em] flex flex-col gap-4 rounded-[1em]"
                  sx={{ bgcolor: "#9595951e" }}
                >
                  <IImage src={img} />
                  <Box className="">
                    <IText style="title">{name ?? ""}</IText>
                  </Box>
                </Box>
              </Grid>
              <Grid size={{ xs: 12, sm: 8 }}>
                <Box className=" flex flex-col gap-[1em]">
                  <IText>Bio Summary</IText>

                  {details.map(([key, value]) => (
                    <Grid container key={key}>
                      <Grid size={12}>
                        <Box
                          className="rounded-full px-4"
                          sx={{ bgcolor: "#9595951e" }}
                        >
                          <IText bold>{key.toUpperCase()}</IText>
                        </Box>
                      </Grid>
                      <Grid size={12}>
                        <Box component="ul" className=" red">
                          {Array.isArray(value) ? (
                            value.map((val, i) => (
                              <Box key={i} className=" pl-4" component="li">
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
                  ))}
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Box>

      <ISection title="More Members">
        <Box className="  flex flex-col gap-[1em]">
          <IText style="title"> View More Members</IText>
          <IText>Click the Card to view</IText>
          <Grid container className="" spacing={4}>
            {otherMembers.map((member) => (
              <Grid key={member.name} className="" size={{ xs: 12 }}>
                <Box className=" sm:w-[40%]">
                  <IProfile
                    img={member.img}
                    role={member.role}
                    name={member.name}
                    setMember={handleSelectMember}
                  />
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </ISection>
    </>
  );
};

export default BioSection;

/*import { useState, type Dispatch, SetStateAction } from "react";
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
          <IText sx={{ height: "2em" }} style="title">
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
                      <IText style="title">{name}</IText>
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
                                  <IText bold>{key.toUpperCase()}</IText>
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
                          );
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
                );
            })}
          </Grid>
        </Box>
      </ISection>
    </>
  );
};

export default BioSection;
*/
