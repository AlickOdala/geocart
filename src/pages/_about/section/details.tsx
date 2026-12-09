import { useEffect, useState } from "react";
import { Box, Grid } from "@mui/material";
import { ArrowForward, CheckCircle } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import {
  IBgImage,
  IText,
  ITextIcon,
  ISectionBlock,
} from "../../../iui/i-material";

// TODO: change these two to match your routes
const TEAM_PATH = "/team";
const FAQ_PATH = "/faq";

// ---------- data types (they follow data.json) ----------
type Point = { point: string; desc: string };

type SectionMeta = {
  title: string;
  intro?: string;
  home?: { title: string; desc: string; cta: string };
};

type PagesData = {
  sections: Record<string, SectionMeta>;
  about: { details: string[]; audience?: string[] };
  goals: { overall_goal: string; ambition: string; objectives: Point[] };
  services: { title: string; desc: string; points: Point[] }[];
  our_work: { title: string; date?: string; details: string }[];
  why_choose_us: { title: string; desc: string }[];
};

interface AboutProps {
  dataset: { pages: PagesData };
  ref?: any;
}

// ---------- the left navigation ----------
const NAV = [
  { id: "about", label: "About Us" },
  { id: "goals", label: "Our Goals" },
  { id: "services", label: "Our Services" },
  { id: "our-work", label: "Our Work" },
  { id: "why-choose-us", label: "Why Choose Us" },
];

const scrollToId = (id: string) =>
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

// Tighter spacing for text inside lists (IText adds py-2 by default)
const tight = { className: "py-[0.2em]" };

// ---------- one section of the page: title + information ----------

const Hero = ({ dataset, ref }: AboutProps) => {
  const navigate = useNavigate();
  const [active, setActive] = useState(NAV[0].id);

  const { sections, about, goals, services, our_work, why_choose_us } =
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

  // Team and FAQs are separate pages, so they are links, not sections
  const otherPages = [
    { meta: sections.team, path: TEAM_PATH, label: "Our Team" },
    { meta: sections.faq, path: FAQ_PATH, label: "FAQs" },
  ];

  return (
    <Box ref={ref}>
      <IBgImage
        img="/pcmap.webp"
        blur={2}
        opacity={0.35}
        parallax
        sx={{ py: "2em", px: { xs: "0.8em", sm: "1.5em" } }}
      >
        <Grid container spacing={{ xs: 2, sm: 3 }}>
          {/* ============ LEFT: navigation (sm and above only) ============ */}
          <Grid
            size={{ xs: 12, sm: 4, md: 3 }}
            sx={{ display: { xs: "none", sm: "block" } }}
          >
            <Box
              component="nav"
              sx={{
                position: "sticky",
                top: "1em", // make this your navbar height if you have a fixed header
                borderRadius: "2em",
                p: "1.2em",
                bgcolor: "#1743747c",
                backdropFilter: "blur(6px)",
                boxShadow: 3,
              }}
            >
              <IText style="caption" fx={1.2} color="text.secondary" caps>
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
                    sx={{
                      cursor: "pointer",
                      px: "0.8em",
                      borderRadius: "0.8em",
                      borderLeft: "3px solid",
                      borderColor: isActive ? "primary.main" : "transparent",
                      bgcolor: isActive ? "#65aec627" : "transparent",
                      transition: "all 0.2s ease",
                      "&:hover": { bgcolor: "#65aec61a" },
                    }}
                  >
                    <IText
                      fx={0.95}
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
                <IText style="caption" fx={1.2} color="text.secondary" caps>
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
                    <IText fx={0.95} color="secondary.main" props={tight}>
                      {p.label}
                    </IText>
                    <ArrowForward fontSize="small" color="secondary" />
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* ============ RIGHT: the A4-style page ============ */}
          <Grid size={{ xs: 12, sm: 8, md: 9 }} className="">
            <ISectionBlock
              id="about"
              height="90dvh"
              title={sections.about.title}
            >
              {about.details.map((text, i) => (
                <IText key={i}  props={tight}>
                  {text}
                </IText>
              ))}
              {about.audience && (
                <Box className="flex flex-wrap gap-[0.5em] pt-[0.5em]">
                  {about.audience.map((a) => (
                    <Box
                      key={a}
                      sx={{
                        border: "1px solid #5896c8",
                        borderRadius: "2em",
                        px: "0.9em",
                        py: "0.1em",
                        fontSize: "0.9em",
                      }}
                    >
                      {a}
                    </Box>
                  ))}
                </Box>
              )}
              <Goals goals={goals} sections={sections} />
            </ISectionBlock>
          </Grid>
        </Grid>
      </IBgImage>
    </Box>
  );
};

const Goals = ({ goals, sections }: PagesData) => {
  return (
    <ISectionBlock inSection id="goals" title={sections.goals.title}>
      <IText fx={1} props={tight}>
        {goals.overall_goal}
      </IText>
      <IText fx={1} props={tight}>
        {goals.ambition}
      </IText>
      <Box className="flex flex-col gap-[0.8em] pt-[0.5em]">
        {goals.objectives.map((o, i) => (
          <Box key={o.point} className="flex gap-[0.8em] items-start">
            <Box
              sx={{
                width: "1.4em",
                height: "1.4em",
                flexShrink: 0,
                mt: "0.2em",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "primary.main",
                color: "background.default",
                fontSize: "0.9em",
                fontWeight: "bold",
              }}
            >
              {i + 1}
            </Box>
            <Box>
              <IText bold fx={1} props={tight}>
                {o.point}
              </IText>
              <IText props={tight}>
                {o.desc}
              </IText>
            </Box>
          </Box>
        ))}
      </Box>
      {/* ----- Services ----- */}
    </ISectionBlock>
  );
};

export default Hero;
/**
 *  <SectionBlock id="about" title={sections.about.title}>
              {about.details.map((text, i) => (
                <IText key={i} fx={1} props={tight}>
                  {text}
                </IText>
              ))}
              {about.audience && (
                <Box className="flex flex-wrap gap-[0.5em] pt-[0.5em]">
                  {about.audience.map((a) => (
                    <Box
                      key={a}
                      sx={{
                        border: "1px solid #5896c8",
                        borderRadius: "2em",
                        px: "0.9em",
                        py: "0.1em",
                        fontSize: "0.9em",
                      }}
                    >
                      {a}
                    </Box>
                  ))}
                </Box>
              )}
            </SectionBlock>
 */
/**
 *  {/* ----- Goals ----- 
           

            {/* ----- Services ----- 
            <SectionBlock id="services" title={sections.services.title}>
              {services.map((s) => (
                <Box key={s.title} className="flex flex-col pb-[0.8em]">
                  <IText bold fx={1.1} color="secondary.main" props={tight}>
                    {s.title}
                  </IText>
                  <IText fx={1} props={tight}>
                    {s.desc}
                  </IText>
                  {s.points.map((p) => (
                    <Box key={p.point} className="flex gap-[0.7em] items-start">
                      <CheckCircle
                        color="primary"
                        fontSize="small"
                        sx={{ mt: "0.4em", flexShrink: 0 }}
                      />
                      <Box>
                        <IText bold fx={1} props={tight}>
                          {p.point}
                        </IText>
                        <IText fx={0.95} props={tight}>
                          {p.desc}
                        </IText>
                      </Box>
                    </Box>
                  ))}
                </Box>
              ))}
            </SectionBlock>

            {/* ----- Our Work ----- 
            <SectionBlock
              id="our-work"
              title={sections.our_work.title}
              intro={sections.our_work.intro}
            >
              {our_work.map((w) => (
                <Box key={w.title} className="flex flex-col pb-[0.6em]">
                  <IText bold fx={1.05} color="secondary.main" props={tight}>
                    {w.title}
                  </IText>
                  {w.date && (
                    <IText fx={0.85} color="text.secondary" props={tight}>
                      {w.date}
                    </IText>
                  )}
                  <IText fx={1} props={tight}>
                    {w.details}
                  </IText>
                </Box>
              ))}
            </SectionBlock>

            {/* ----- Why choose us ----- 
            <SectionBlock
              id="why-choose-us"
              title={sections.why_choose_us.title}
            >
              {why_choose_us.map((w) => (
                <Box key={w.title} className="flex flex-col pb-[0.4em]">
                  <IText bold fx={1.05} color="secondary.main" props={tight}>
                    {w.title}
                  </IText>
                  <IText fx={1} props={tight}>
                    {w.desc}
                  </IText>
                </Box>
              ))}
            </SectionBlock>

            {/* ----- Team and FAQs: separate pages, so just links ----- 
            <Box
              sx={{
                borderTop: "1px solid #5896c855",
                pt: "1.5em",
                pb: "1.5em",
              }}
            >
              <Grid container spacing={2}>
                {otherPages.map((p) => (
                  <Grid key={p.path} size={{ xs: 12, sm: 6 }}>
                    <Box
                      sx={{
                        height: "100%",
                        borderRadius: "1.5em",
                        p: "1.2em",
                        bgcolor: "#65aec627",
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
                      <Box sx={{ pt: "0.8em" }}>
                        <ITextIcon
                          disableStyle
                          bolder
                          textcolor="primary.light"
                          onClick={() => navigate(p.path)}
                        >
                          {p.meta.home?.cta ?? p.label}&nbsp;
                          <ArrowForward fontSize="small" />
                        </ITextIcon>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
 */
