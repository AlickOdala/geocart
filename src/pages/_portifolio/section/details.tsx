import { useEffect } from "react";
import { Box, Grid } from "@mui/material";
import { Notifications } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import {
  ICard,
  IImage,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import { imageUrl } from "../../../gallery";
import type { AppData } from "../../../gallery";

// Tighter spacing for text inside lists (IText adds py-2 by default)
const tight = { className: "py-[0.2em]" };

interface DetailsProps {
  dataset: AppData["pages"]; // `pages`, from the portfolio layout
  toView?: string; // the project id from /portifolio/:id
}

const Details = ({ dataset, toView }: DetailsProps) => {
  const navigate = useNavigate();

  // our_work is one stand-alone section:
  // { title, intro, home, projects, images }
  const { title, intro, projects, images } = dataset.our_work;

  // The pictures of the whole gallery, for the lightbox to swipe through
  const allSlides = images.map((m) => ({ src: m.src }));

  // FIX: a link like /portifolio/study-area-maps-for-researchers scrolls to
  // that project. (The old code shared one ref between all projects, so it
  // could only ever point at the last one.)
  useEffect(() => {
    if (!toView) return;
    const t = setTimeout(() => {
      document
        .getElementById(toView)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
    return () => clearTimeout(t);
  }, [toView]);

  return (
    <ISection>
      <Box className="">
        <IText style="title" fx={1.5}>
          {title}
        </IText>
        <IText>{intro}</IText>
      </Box>

      <Box className=" m-[auto] " sx={{ width: { xs: "auto", sm: "80%" } }}>
        {/* ---------- Projects ---------- */}
        <Box className=" flex flex-col gap-[2em]">
          {projects.map((w) => {
            const slides = w.img.map((m) => ({ src: m.src }));
            const active = w.id === toView;

            return (
              <ICard
                key={w.id}
                sx={{
                  bgcolor: "transparent",
                  border: "1px solid",
                  borderColor: active ? "primary.main" : "transparent",
                }}
              >
                <Box
                  id={w.id}
                  className="flex flex-col gap-[0.4em]"
                  sx={{ scrollMarginTop: "1em" }}
                >
                  <IText
                    bold
                    fx={1.5}
                    fm={2.5}
                    props={tight}
                    center
                    smAlign="left"
                    color="primary.main"
                  >
                    {w.title}
                  </IText>

                  {w.date && (
                    <IText fx={0.85} color="text.secondary" props={tight}>
                      {w.date}
                    </IText>
                  )}

                  <IText center smAlign="left">
                    {w.desc}
                  </IText>

                  {/* FIX: `img` is a list now (an empty list is still "true",
                      so the old `w.img && ...` always ran) */}
                  {w.img.length > 0 && (
                    <Grid container spacing={2} sx={{ pt: "0.5em" }}>
                      {w.img.map((m, i) => (
                        <Grid key={m.id} size={{ xs: 12, sm: 4 }}>
                          <IImage
                            src={m.src}
                            srcset={slides}
                            i={i}
                            alt={m.title}
                          />
                        </Grid>
                      ))}
                    </Grid>
                  )}
                </Box>
              </ICard>
            );
          })}
        </Box>

        {/* ---------- All the pictures ---------- */}
        <Box className="flex flex-col gap-[1em] pt-[3em]">
          <IText style="title" fx={1.5}>
            Gallery
          </IText>
          <Grid container spacing={2}>
            {images.map((m, i) => (
              <Grid key={m.id} size={{ xs: 6, sm: 4, md: 3 }}>
                <IImage
                  src={m.src}
                  srcset={allSlides}
                  i={i}
                  ratio={1}
                  alt={m.title}
                />
                <IText fx={0.85} props={tight}>
                  {m.title}
                </IText>
                {m.service && (
                  <IText fx={0.8} color="primary.main" props={tight}>
                    {m.service}
                  </IText>
                )}
                {m.desc && (
                  <IText fx={0.8} color="text.secondary" props={tight}>
                    {m.desc}
                  </IText>
                )}
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* ---------- Online lessons ---------- */}
        {/* FIX: the background was the bare text "manmap.webp", which only
            works from the site root. imageUrl() gives the real address. */}
        <ICard background={imageUrl("manmap.webp")}>
          <Box className="">
            <IText style="title" fx={1.5}>
              Online Lessons
            </IText>
          </Box>
          <IText>Feel Free To Join Our Online classes!</IText>
          <ITextIcon disableStyle textcolor="primary.main" bolder>
            <Notifications color="primary" />
            Not Yet Available!
          </ITextIcon>
        </ICard>

        <Box className=" py-[3em]">
          <ITextIcon
            disableStyle
            textcolor="primary.main"
            bolder
            onClick={() => navigate("/contact")}
          >
            Contact Us
          </ITextIcon>
        </Box>
      </Box>
    </ISection>
  );
};

export default Details;

/*import { useEffect, useRef, useState } from "react";
import { Box, Grid } from "@mui/material";
import { ArrowForward, CheckCircle, Notifications } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import {
  IBgImage,
  IText,
  ITextIcon,
  ISectionBlock,
  ISection,
  ICard,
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
  our_work: {
    title: string;
    date?: string;
    details?: string;
    img?: string;
    desc?: string;
  }[];
};

interface AboutProps {
  dataset: { pages: PagesData };
  ref?: any;
  toView: string;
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

const Hero = ({ dataset, ref, toView }: AboutProps) => {
  const navigate = useNavigate();
  const workRef = useRef<HTMLDivElement>(null);
  const { sections, our_work } = dataset;

  const handleRef = (nameId: string) => {
    if (nameId == toView) {
      workRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <Box ref={ref}>
      <ISection>
        <Box className="">
          <IText style="title" fx={1.5}>
            {sections.our_work.title}s
          </IText>
          <IText>{sections.our_work.intro}</IText>
        </Box>
        <Box className=" m-[auto] " sx={{ width: { xs: "auto", sm: "80%" } }}>
          <Box className=" flex flex-col gap-[2em]">
            {our_work.map((w) => (
              <Box
                component={ICard}
                key={w.title}
                className=" flex flex-col pb-[0.6em] "
                sx={{ bgcolor: "transparent" }}
              >
                <Box ref={workRef} onChange={() => handleRef(w.title)}>
                  <IText
                    bold
                    fx={1.5}
                    fm={2.5}
                    props={tight}
                    center
                    smAlign="left"
                    color="primary.main"
                  >
                    {w.title}
                  </IText>
                </Box>

                {w.date && (
                  <IText fx={0.85} color="text.secondary" props={tight}>
                    {w.date}
                  </IText>
                )}
                <Grid className="" container spacing={2}>
                  {w.img && (
                    <>
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <Box component={"img"} src={w.img} />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <IText center smAlign="left">
                          {w.desc}
                        </IText>
                      </Grid>
                    </>
                  )}
                  {!w.img && (
                    <Grid size={{ xs: 12 }}>
                      <IText center smAlign="left">
                        {w.desc}
                      </IText>
                    </Grid>
                  )}
                </Grid>
              </Box>
            ))}
          </Box>

          <ICard background="manmap.webp">
            <Box className="">
              <IText style="title" fx={1.5}>
                {"Online Lessions"}
              </IText>
            </Box>
            <IText>Feel Free To Join Our Online classes!</IText>
            <ITextIcon disableStyle textcolor="primary.main" bolder>
              <Notifications color="primary" />
              Not Yet Available!
            </ITextIcon>
          </ICard>

          <Box className=" py-[3em]">
            <ITextIcon
              disableStyle
              textcolor="primary.main"
              bolder
              onClick={() => navigate("/contact")}
            >
              Contact Us
            </ITextIcon>
          </Box>
        </Box>
      </ISection>
    </Box>
  );
};

export default Hero;
*/
