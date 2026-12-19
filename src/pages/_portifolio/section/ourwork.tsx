import { useNavigate, useParams } from "react-router-dom";
import { ICard, ISection, IText, ITextIcon } from "../../../iui/i-material";
import { Box, Grid } from "@mui/material";
import { DateRange } from "@mui/icons-material";

const OurWork = ({ data }: { data: Record<string, any> }) => {
  const home = data.sections.our_work.home;
  const ourWork = data.our_work;
  const navigate = useNavigate();


  const { cta, desc, title } = home;



  return (
    <ISection title="Our Work">
      <Box className=" flex flex-col gap-[2em]">
        <IText style="title" center smAlign="left">
          {title}
        </IText>
        <IText center smAlign="left">
          {desc}
        </IText>
      </Box>
      <Box className="">
        {ourWork.slice(0, 1).map((c) => (
          <ICard sx={{ bgcolor: "transparent" }} className="gap-[2em] flex">
            <IText fx={1.5} style="title">
              {c.title}
            </IText>
            <Box className="flex gap-[1em] items-center" sx={{}}>
              <DateRange sx={{ color: "primary.main" }} />
              <IText color="primary.main">
                {c.date} | {c.time}
              </IText>
            </Box>
            <Grid className="" container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Box className="flex flex-col gap-[1em]">
                  {c.img.map((image) => (
                    <Box
                      key={image.src}
                      component="img"
                      src={image.src}
                      alt={image.desc || c.title}
                      loading="lazy"
                      sx={{ width: "100%", height: "auto" }}
                    />
                  ))}
                </Box>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <IText center>{c.details}</IText>
              </Grid>
            </Grid>

            <Box className="">
              <ITextIcon
                textcolor="primary.main"
                disableStyle
                bolder
                onClick={() => navigate("eclasses/")}
              >
                Learn More
              </ITextIcon>
            </Box>
          </ICard>
        ))}
      </Box>

      <Box className="flex justify-center py-[1em]">
        <ITextIcon
          onClick={() => navigate("portifolio")}
          sx={{ borderRadius: "50px" }}
        >
          {cta}
        </ITextIcon>
      </Box>
    </ISection>
  );
};

export default OurWork;
//
