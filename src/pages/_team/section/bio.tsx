import { useRef, useState } from "react";
import { Box, Grid } from "@mui/material";
import {
  IIcon,
  IImage,
  IProfile,
  ISection,
  IText,
  ICard,
  ITextIcon,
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

const tight = { className: "py-[0.15em]" };
const BioSection = ({ members, memberIn, setMember }: BioProps) => {
  const [memberName, setMemberName] = useState(memberIn ?? "");
  const [expand, setExpand] = useState(false);
  // Points at the top of the bio section so we can scroll back to it
  const topRef = useRef<HTMLDivElement>(null);

  // Switch to the clicked member, then scroll up to their bio
  const handleSelectMember = (name: string) => {
    setMemberName(name);
    setExpand(!expand);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // `find` returns undefined when nothing matches, so handle that case
  // instead of destructuring it (which would crash the page).
  const toView = members.find((member) => member?.name === memberName);

  const name = toView?.name;
  const img = toView?.img;
  const bio = toView?.bio;

  // Fields shown in the bio list (everything except name and img)
  const details = toView
    ? Object.entries(toView).filter(
        ([key, value]) =>
          key !== "name" && key !== "img" && value !== undefined,
      )
    : [];

  const otherMembers = members.filter((member) => member.name !== memberName);
  console.log("bio", bio);
  return (
    <Box className=" " sx={{ minHeight: "100dvh" }}>
      <Box className="pt-[1em] px-[1em] flex justify-right items-right ">
        <IIcon
          onClick={() => setMember("")}
          className="w-fit flex offset-right"
        >
          <Close />
        </IIcon>
      </Box>
      <Box
        spacing={2}
        component={Grid}
        container
        className="  pt-[1em] p-4"
        direction={{ xs: "column-reverse", sm: "row" }}
      >
        <Grid className="" size={{ sm: 3 }}>
          <Box
            className="  sm:h-[85dvh] px-[1em] pt-[2em]"
            sx={{
              position: "sticky",
              top: "1em", // make this your navbar height if you have a fixed header
              borderRadius: "1em",
              p: "1.2em",
              //bgcolor: "#1743747c",
              backdropFilter: "blur(6px)",
              boxShadow: 3,
              border: "0.1px solid",
              color: "rgb(73, 156, 201)",
            }}
          >
            <IText bold fx={1.5} color="text.secondary">
              {" "}
              View More Members
            </IText>
            <IText style="caption" fx={0.9} className="pt-[2em]">
              Click the Card to view
            </IText>
            <Grid container className="" spacing={4}>
              {otherMembers.map((member) => (
                <Grid key={member.name} className="" size={{ xs: 12 }}>
                  <IProfile
                    img={member.img}
                    role={member.role}
                    name={member.name}
                    setMember={handleSelectMember}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Grid>
        <Box
          component={Grid}
          className=" sm:h-[95dvh]"
          size={{ xs: 12, sm: 9 }}
          spacing={1}
          ref={topRef}
        >
          <Box
            sx={{
              height: { xs: "auto", sm: "90dvh" },
              overflow: { xs: "auto", sm: "hidden" },
              overflowY: { xs: "none", sm: "auto" },
              block: "start",
              pt: { xs: 0, sm: 1 },
            }}
          >
            <ICard sx={{ bgcolor: "#3b444b2e" }}>
              <IText style="title" fx={1.5} color="primary.main">
                {name}
              </IText>
              <Box component={Grid} container className="" spacing={2}>
                <Box component={Grid} className="" size={{ xs: 12, sm: 5 }}>
                  <Box
                    component={"img"}
                    className="rounded-[1em]"
                    src={img}
                    height={"100%"}
                  />
                </Box>
                <Box component={Grid} className="" size={{ xs: 12, sm: 7 }}>
                  <IText
                    style="caption"
                    fx={1.2}
                    color="primary.main"
                    sx={{ display: { xs: "block", sm: "none" } }}
                  >
                    Quick View {name}
                  </IText>
                  <Box
                    className=" w-full px-[1em]"
                    onClick={() => setExpand(!expand)}
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      zIndex: 1,
                      bgcolor: "primary.main",
                      color: "background.default",
                      borderRadius: "0 0 1em 1em",
                      cursor: "pointer",
                    }}
                  >
                    <IText style="caption" fx={0.9} color="background.default">
                      Expand
                    </IText>
                  </Box>
                  <Box
                    className="  red gap-[1em]"
                    component={Grid}
                    container
                    sx={{
                      height: !expand && "40dvh",
                      overflow: !expand && "hidden",
                      pb: "2em",
                      transition: "ease-out",
                    }}
                  >
                    {details.slice(0, -1).map(([key, value]) => (
                      <Grid size={{ xs: 23, sm: 8 }} key={key} className="">
                        <Box
                          className="rounded-full px-4"
                          sx={{ bgcolor: "#9595951e" }}
                        >
                          <IText style="caption" bold caps color="primary,main">
                            {key}
                          </IText>
                        </Box>

                        <Box component="ul" className=" ">
                          {Array.isArray(value) ? (
                            value.map((val, i) => (
                              <IText
                                sx={{ padding: 0, height: "0", pl: 2 }}
                                fx={0.8}
                                props={tight}
                              >
                                {val}
                              </IText>
                            ))
                          ) : (
                            <IText
                              sx={{ padding: 0, height: "0", pl: 2 }}
                              props={tight}
                              fx={0.8}
                            >
                              {value}
                            </IText>
                          )}
                        </Box>
                      </Grid>
                    ))}
                  </Box>
                </Box>
              </Box>
            </ICard>
            <ICard sx={{ bgcolor: "#3b444b2e" }}>
              <IText style="caption" fx={1.2} color="primary.main">
                Details About {name}
              </IText>
              <Box className=" flex flex-col gap-[2em]">
                {bio.map((c) => (
                  <IText center smAlign="left">
                    {c}
                  </IText>
                ))}
              </Box>
            </ICard>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default BioSection;
/**
 *  <Box
        
        className="px-[1em] pb-[4em] "
        sx={{ minHeight: "92dvh", scrollMarginTop: "1em" }}
      >
       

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
                        <Box component="ul" className=" ">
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
      
      </ISection>
 */
