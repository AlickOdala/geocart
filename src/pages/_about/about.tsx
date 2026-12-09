import { lazy, useRef } from "react";
import { useOutletContext } from "react-router-dom";
import { ISection, IForm, IText } from "../../iui/i-material";
import type { FormImputProps } from "../../iui/i-material";

interface AboutType {
  ads?: boolean;
}

const AdsSection = lazy(() => import("./section/ads"));
const HeroSection = lazy(() => import("./section/hero"));
// The Hero file is now the whole About page: the A4-style page with the left
// navigation. It covers About, Goals, Services, Our Work and Why Choose Us.
const DetailsSection = lazy(() => import("./section/details"));
const missionSection = lazy(() => import("./section/mission"));
const ServiceSection = lazy(() => import("../_servuces/section/snapServices"));


const About = ({ ads }: AboutType) => {
  const dataset = useOutletContext<any>();
  const viewRef = useRef<HTMLDivElement>(null);
  const contactTitle = dataset?.pages?.sections?.contact?.title ?? "Contact Us";
  const pages = dataset.pages;
  const home = pages.sections.about;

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
      type: "tel",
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

  const hundleView = () => {
    viewRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (ads) return <AdsSection />;

  return (
    <>
      <HeroSection setView={hundleView} data={home} />
      <DetailsSection ref={viewRef} dataset={dataset} />
      <ServiceSection />
      <ISection title={contactTitle}>
        <IText style="title"> Lets Start Your Project Now!</IText>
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
