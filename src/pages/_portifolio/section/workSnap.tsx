import { Box, Grid } from "@mui/material";
import { ICard, ISection, IText, ITextIcon } from "../../../iui/i-material";
import { useNavigate, useOutletContext } from "react-router-dom";
import { ArrowForward, DateRange } from "@mui/icons-material";

const WorkSnap = ({ id }: { id?: string }) => {
  const navigate = useNavigate();
  const dataset = useOutletContext<any>();
  const page = dataset.pages;

  const ourWork = page.our_work;
  const tight = { className: "py-[0.2em]" };


  return (
    <ISection>
      <IText style="title">About Our Work</IText>
      <Box className="my-[2em] flex flex-col gap-[1em]" id={id}>
        {ourWork.slice(0, 3).map((w) => (
          <Box
            component={ICard}
            key={w.title}
            className=" flex flex-col "
            sx={{ bgcolor: "transparent" }}
          >
            <IText bold fx={1.2} props={tight} color="primary.main">
              {w.title}
            </IText>
            {w.date && (
              <IText fx={0.85} color="text.secondary" props={tight}>
                {w.date}
              </IText>
            )}
            <Grid className="" container spacing={2}>
              {w.img?.length > 0 && (
                <>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Box className="flex flex-col gap-[1em]">
                      {w.img.map((image) => (
                        <Box
                          key={image.src}
                          component="img"
                          src={image.src}
                          alt={image.desc || w.title}
                          loading="lazy"
                          sx={{ width: "100%", height: "auto" }}
                        />
                      ))}
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <IText>{w.details.slice(0, 150)}</IText>
                  </Grid>
                </>
              )}
              {w.img?.length === 0 && (
                <Grid size={{ xs: 12 }}>
                  <IText>{w.details.slice(0, 150)}</IText>
                </Grid>
              )}
            </Grid>
            <Box className=" pt-[2em]">
              <ITextIcon
                disableStyle
                textcolor="primary.main"
                onClick={() => navigate(`/portifolio/${w.title}`)}
              >
                <IText style="caption">Learn More</IText>
                <ArrowForward />
              </ITextIcon>
            </Box>
          </Box>
        ))}
      </Box>
    </ISection>
  );
};

export default WorkSnap;
