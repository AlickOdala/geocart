import React, { lazy } from "react";
import { useOutletContext } from "react-router-dom";
import {
  AccountBalance,
  Biotech,
  Business,
  EmojiEvents,
  Insights,
  LibraryBooks,
  Map,
  School,
  Science,
  Troubleshoot,
  VerifiedUser,
  VolunteerActivism,
} from "@mui/icons-material";
import { ISection, IForm, IText } from "../../iui/i-material";

interface AboutType {
  ads?: any;
}

const AdsSection = lazy(() => import("./section/ads"));
const HeroSection = lazy(() => import("./section/hero"));
const MissionSection = lazy(() => import("./section/mission"));
const SnapService = lazy(()=>import("../_servuces/section/snapServices"))
const PurposeSection =lazy(()=>import("../_whyUs/purposecomp"))

const About = ({ ads }: AboutType) => {
  const dataset = useOutletContext() as any;
  const page = dataset.pages;
  const about = page.about;
  const goal = page.goals;

  const audience = about.audience;
  const whyUs = page.why_choose_us;

  const listToAud = [
    {
      label: audience[0],
      icon: <Biotech sx={{ fontSize: { xs: "4em", sm: "5em" } }} />,
    },
    {
      label: audience[1],
      icon: <VolunteerActivism sx={{ fontSize: { xs: "4em", sm: "5em" } }} />,
    },
    {
      label: audience[2],
      icon: <AccountBalance sx={{ fontSize: { xs: "4em", sm: "5em" } }} />,
    },
    {
      label: audience[3],
      icon: <Business sx={{ fontSize: { xs: "4em", sm: "5em" } }} />,
    },
  ];

  const size = {
    fontSize: { xs: "3em", sm: "4em" },
    color: "#f5f5f57c",
  };

  const objectives = goal.objectives;

  const inGoal = [
    { label: objectives[0], icon: <Insights sx={size} /> },
    { label: objectives[1], icon: <Map sx={size} /> },
    { label: objectives[2], icon: <School sx={size} /> },
    { label: objectives[3], icon: <Science sx={size} /> },
    { label: objectives[4], icon: <Troubleshoot sx={size} /> },
    { label: objectives[5], icon: <VerifiedUser sx={size} /> },
    { label: objectives[5], icon: <EmojiEvents sx={size} /> },
  ];

  const mission = {...goal, objectives:inGoal};

  const formImput =[
   {
         name: "name",
         placeholder: "Enter Your Full Name ",
         type: "text",
         required: true,
         rows: 1,
         fieldText: "Enter Your Name",
         xs: 12,
         sm: 4,
       },
       {
         name: "email",
         placeholder: "Enter Email e.g example@email.com",
         type: "email",
         required: true,
         rows: 1,
         fieldText: "Enter Your Email",
         xs: 12,
         sm: 4,
       },
       {
         name: "phone",
         placeholder: "Enter Active Phone Number ",
         type: "phone",
         required: true,
         rows: 1,
         fieldText: "WhatsApp or Call Number",
         xs: 12,
         sm: 4,
       },
       {
         name: "message",
         placeholder: "Leave Message",
         type: "text",
         required: false,
         rows: 4,
         fieldText: "Send Your Message",
         multiline: true,
         xs: 12,
         sm: 12,
       },
  ]

  if (ads) return <AdsSection />;

  return (
    <>
      <HeroSection about={about} />
      <MissionSection mission={mission} />
      <SnapService />
      <ISection title="Our Purpose">
        <PurposeSection/>
      </ISection>
      <ISection title="Our Service">
        <IText style="title"> Lets Start Your Project Now!</IText>
        <IForm formInput={formImput} />
      </ISection>
      
    </>
  );
};

export default About;
