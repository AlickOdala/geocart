import { lazy, useRef, useState, useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import {
  ISection,
  IForm,
  IText,
  ITextIcon,
  ICard,
  IBgImage,
} from "../../iui/i-material";
import type { FormImputProps } from "../../iui/i-material";
import { Grid, Box } from "@mui/material";
import { ArrowForward, CheckCircle } from "@mui/icons-material";
import tabmap from "../../assets/webuse/tabmap.webp";

//=================================================================================
//Props & Ttypes
interface AboutType {
  ads?: boolean;
}

// ---------- data types (they follow data.json) ----------
type Point = { point: string; desc: string };

interface OtherPages {
  meta: string;
  path: string;
  label: string;
}

type SectionMeta = {
  title: string;
  intro?: string;
  home?: { title: string; desc: string; cta: string };
};

export type PagesData = {
  sections?: Record<string, SectionMeta>;
  about?: { details: string[]; audience?: string[] };
  goals?: { overall_goal: string; ambition: string; objectives: Point[] };
  services?: { title: string; desc: string; points: Point[] }[];
  our_work?: { title: string; date?: string; details: string }[];
  why_choose_us?: { title: string; desc: string }[];
};
//=================================================================================

//=================================================================================
//Components calling
const AdsSection = lazy(() => import("./section/ads"));
const HeroSection = lazy(() => import("./section/hero"));
const DetailsSection = lazy(() => import("./section/details"));
const PortifolioSection = lazy(() => import("../_portifolio/section/workSnap"));
const ServiceSection = lazy(() => import("../_servuces/section/snapServices"));
const GoalsSection = lazy(() => import("./section/goals"));
const ChooseUsSection = lazy(() => import("./section/whyus"));
//=================================================================================

const NAV = [
  { id: "about", label: "About Us" },
  { id: "goals", label: "Our Goals" },
  { id: "services", label: "Our Services" },
  { id: "our-work", label: "Our Work" },
  { id: "why-choose-us", label: "Why Choose Us" },
];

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

//================================================================================
//Declaration
const TEAM_PATH = "/team/";
const FAQ_PATH = "render/faq";
const tight = { className: "py-[0.2em]" };
const scrollToId = (id: string) =>
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
//================================================================================

const About = ({ ads }: AboutType) => {
  const [active, setActive] = useState(NAV[0].id);
  const navigate = useNavigate();
  const dataset = useOutletContext<any>();
  const viewRef = useRef<HTMLDivElement>(null);
  const pages = dataset.pages;
  const home = pages.sections.about;
  const { sections, goals, why_choose_us } =
    dataset.pages;

  // Highlight the nav item of the section that is currently on screen
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const hundleView = () => {
    viewRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (ads) return <AdsSection section={sections.about} />;

  const otherPages = [
    { meta: sections.team, path: TEAM_PATH, label: "Our Team" },
    { meta: sections.faq, path: FAQ_PATH, label: "FAQs" },
  ];

  return (
    <Box>
      <HeroSection setView={hundleView} data={home} />
      <Box
        className="  pt-[0.5em]"
        component={Grid}
        container
        spacing={{ sm: 2 }}
        sx={{ height: { xs: "auto", sm: "95dvh" } }}
      >
        <Box
          component={Grid}
          size={{ xs: 12, sm: 4, md: 3 }}
          className=" h-[85dvh]"
          sx={{
            display: { xs: "none", sm: "block" },
          }}
        >
          <Box
            className="  h-[85dvh]  ml-[2em]"
            component="nav"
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
            <IText style="caption" bold color="text.secondary" caps>
              On this page
            </IText>

            {NAV.map((item) => {
              const isActive = active === item.id;
              return (
                <Box
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => scrollToId(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") scrollToId(item.id);
                  }}
                  className="flex items-center mt-[0.2em]"
                  sx={{
                    cursor: "pointer",
                    px: "0.8em",
                    borderRadius: "0.8em",
                    border: "0.2px solid",
                    borderColor: isActive ? "primary.main" : "transparent",
                    bgcolor: isActive ? "#65aec627" : "transparent",
                    transition: "all 0.2s ease",
                    "&:hover": { bgcolor: "#65aec61a" },
                    height: "1.5em",
                  }}
                >
                  <IText
                    fx={0.6}
                    bold={isActive}
                    color={isActive ? "primary.main" : "text.primary"}
                    props={tight}
                  >
                    {item.label}
                  </IText>
                </Box>
              );
            })}

            <Box
              sx={{
                borderTop: "1px solid #5896c855",
                mt: "1em",
                pt: "0.5em",
              }}
            >
              <IText style="caption" bold color="text.secondary" caps>
                More about us
              </IText>
              {otherPages.map((p) => (
                <Box
                  key={p.path}
                  role="link"
                  tabIndex={0}
                  onClick={() => navigate(p.path)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") navigate(p.path);
                  }}
                  className="flex items-center justify-between"
                  sx={{
                    cursor: "pointer",
                    px: "0.8em",
                    borderRadius: "0.8em",
                    "&:hover": { bgcolor: "#65aec61a" },
                  }}
                >
                  <IText fx={0.6} color="primary.main" props={tight}>
                    {p.label}
                  </IText>
                  <ArrowForward fontSize="inherit" color="primary" />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Grid className="" size={{ xs: 12, sm: 8, md: 9 }}>
          <Box
            className=" pb-[4em]"
            sx={{
              height: { xs: "auto", sm: "90dvh" },
              overflow: { xs: "auto", sm: "hidden" },
              overflowY: { xs: "none", sm: "auto" },
              block: "start",
              pt: { xs: 0, sm: 1 },
            }}
          >
            <DetailsSection id="about" ref={viewRef} dataset={dataset} />
            <GoalsSection id="goals" goals={goals} sections={sections} />
            <ServiceSection id="services" />
            <PortifolioSection id="our-work"/>
            <ChooseUsSection
              why_choose_us={why_choose_us}
              sections={sections}
            />
            <Links otherPages={otherPages} />
          </Box>
        </Grid>
      </Box>
    </Box>
  );
};

const Links = ({ otherPages }: { otherPages: OtherPages }) => {
  const navigate = useNavigate();

  return (
    <ICard sx={{ mx: "1em", height: "60dvh" }} className="items-center" background={tabmap}>
      <IBgImage img={tabmap} bottom={0} bgPosition="center top">
        <Box className=" red h-full">
          <Box
            component={Grid}
            container
            spacing={2}
            className=" px-[1em] pt-[3em] "
          >
            {otherPages.map((p) => (
              <Grid key={p.path} size={{ xs: 12, sm: 6 }}>
                <Box
                  sx={{
                    height: "100%",
                    borderRadius: "1.5em",
                    p: "1.2em",
                    bgcolor: "#356d9e8d",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <IText bold fx={1.1} props={tight}>
                      {p.meta.home?.title ?? p.label}
                    </IText>
                    <IText fx={0.95} props={tight}>
                      {p.meta.home?.desc}
                    </IText>
                  </Box>
                  <Box sx={{ pt: "0.8em" }} className="">
                    <ITextIcon
                      disableStyle
                      bolder
                      textcolor="primary.light"
                      onClick={() => navigate(p.path)}
                    >
                      <IText fx={0.5}>{p.meta.home?.cta ?? p.label}</IText>
                      &nbsp;
                      <ArrowForward fontSize="small" />
                    </ITextIcon>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Box>
        </Box>
      </IBgImage>
    </ICard>
  );
};
export default About;

/**
 * 
     
      
      <ISection title={contactTitle}>
        <IText style="title"> Lets Start Your Project Now!</IText>
        <IForm
          formInput={formImput}
          message="About"
          hiddenFields={{ service: "About page inquiry" }}
        />
      </ISection>
 */
