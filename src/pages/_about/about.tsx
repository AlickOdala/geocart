import { lazy } from "react";
import { useOutletContext } from "react-router-dom";
import {
  EmojiEvents,
  Insights,
  Map,
  School,
  Science,
  Troubleshoot,
  VerifiedUser,
} from "@mui/icons-material";
import { ISection, IForm, IText } from "../../iui/i-material";
import type { FormImputProps } from "../../iui/i-material";

interface AboutType {
  ads?: boolean;
}

const AdsSection = lazy(() => import("./section/ads"));
const HeroSection = lazy(() => import("./section/hero"));
const MissionSection = lazy(() => import("./section/mission"));
const SnapService = lazy(() => import("../_servuces/section/snapServices"));
const PurposeSection = lazy(() => import("../_whyUs/purposecomp"));

const About = ({ ads }: AboutType) => {
  const dataset = useOutletContext<any>();
  const page = dataset.pages;
  const about = page.about;
  const goal = page.goals;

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
    // BUG FIX: this was objectives[5] again, so the last card repeated
    // the previous text. If you only have 6 objectives, delete this line.
    { label: objectives[6], icon: <EmojiEvents sx={size} /> },
  ];

  const mission = { ...goal, objectives: inGoal };

  const formImput: FormImputProps = [
    {
      name: "name",
      placeholder: "Enter Your Full Name ",
      type: "text",
      required: true,
      fieldText: "Enter Your Name",
      xs: 12,
      sm: 4,
    },
    {
      name: "email",
      placeholder: "Enter Email e.g example@email.com",
      type: "email",
      required: true,
      fieldText: "Enter Your Email",
      xs: 12,
      sm: 4,
    },
    {
      name: "phone",
      placeholder: "Enter Active Phone Number ",
      type: "tel", // was "phone", which is not a valid input type
      required: true,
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
  ];

  if (ads) return <AdsSection />;

  return (
    <>
      <HeroSection about={about} />
      <MissionSection mission={mission} />
      <SnapService />
      <ISection title="Our Purpose">
        <PurposeSection />
      </ISection>
      <ISection title="Our Service">
        <IText style="title"> Lets Start Your Project Now!</IText>
        {/* `service` is sent with the message, so the email subject
            no longer says "null" */}
        <IForm
          formInput={formImput}
          message="About"
          hiddenFields={{ service: "About page inquiry" }}
        />
      </ISection>
    </>
  );
};

export default About;
