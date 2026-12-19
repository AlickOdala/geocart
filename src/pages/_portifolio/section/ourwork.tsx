import { useNavigate } from "react-router-dom";
import {
  ICard,
  IImage,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import { Box, Grid } from "@mui/material";
import { DateRange } from "@mui/icons-material";
import { imageUrl } from "../../../common/galley";
import type { AppData } from "../../../common/galley";

// `data` is `pages` from the portfolio layout
const OurWork = ({ data }: { data: AppData["pages"] }) => {
  const navigate = useNavigate();

  // our_work is now one stand-alone section:
  // { title, intro, home, projects, images }
  const { title: sectionTitle, home, projects } = data.our_work;
  const { cta, desc, title } = home;

  return (
    <ISection title={sectionTitle}>
      <Box className=" flex flex-col gap-[2em]">
        <IText style="title" center smAlign="left">
          {title}
        </IText>
        <IText center smAlign="left">
          {desc}
        </IText>
      </Box>

      <Box className="">
        {/* FIX: the projects are in `projects` now, not in `our_work` itself */}
        {projects.slice(0, 1).map((c) => (
          <ICard
            key={c.id}
            sx={{ bgcolor: "transparent" }}
            className="gap-[2em] flex"
          >
            <IText fx={1.5} style="title">
              {c.title}
            </IText>

            {/* FIX: only the first project has a date, and `time` does not exist */}
            {c.date && (
              <Box className="flex gap-[1em] items-center">
                <DateRange sx={{ color: "primary.main" }} />
                <IText color="primary.main">{c.date}</IText>
              </Box>
            )}

            <Grid className="" container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                {/* FIX: `img` is a list now. `cover` is the first picture, and
                    the lightbox can move through all of them */}
                <IImage
                  src={c.cover || imageUrl("oxamap.webp")}
                  srcset={c.img.map((m) => ({ src: m.src }))}
                  alt={c.title}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <IText center>{c.desc}</IText>
              </Grid>
            </Grid>

            <Box className="">
              <ITextIcon
                textcolor="primary.main"
                disableStyle
                bolder
                // FIX: was "eclasses/", which is not a route
                onClick={() => navigate(`/portifolio/${c.id}`)}
              >
                Learn More
              </ITextIcon>
            </Box>
          </ICard>
        ))}
      </Box>

      <Box className="flex justify-center py-[1em]">
        <ITextIcon
          onClick={() => navigate("/portifolio")}
          sx={{ borderRadius: "50px" }}
        >
          {cta}
        </ITextIcon>
      </Box>
    </ISection>
  );
};

export default OurWork;
