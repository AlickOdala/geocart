import { DateRange } from "@mui/icons-material";
import { Box, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
  ICard,
  IImage,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";

interface WorkImage {
  src: string;
}

interface WorkProject {
  title: string;
  date?: string;
  details: string;
  img: WorkImage[];
}

interface OurWorkData {
  our_work: WorkProject[];
  sections: {
    our_work: {
      title: string;
      home: {
        title: string;
        desc: string;
        cta: string;
      };
    };
  };
}

const OurWork = ({ data }: { data: OurWorkData }) => {
  const navigate = useNavigate();
  const { our_work: projects, sections } = data;
  const section = sections.our_work;
  const project = projects[0];

  return (
    <ISection title={section.title}>
      <Box className="flex flex-col gap-[2em]">
        <IText style="title" center smAlign="left">
          {section.home.title}
        </IText>
        <IText center smAlign="left">
          {section.home.desc}
        </IText>
      </Box>

      {project && (
        <ICard
          key={project.title}
          sx={{ bgcolor: "transparent" }}
          className="flex flex-col gap-[2em]"
        >
          <IText fx={1.5} style="title">
            {project.title}
          </IText>

          {project.date && (
            <Box className="flex items-center gap-[1em]">
              <DateRange sx={{ color: "primary.main" }} />
              <IText color="primary.main">{project.date}</IText>
            </Box>
          )}

          <Grid container spacing={2}>
            {project.img.length > 0 && (
              <Grid size={{ xs: 12, sm: 6 }}>
                <IImage
                  src={project.img[0].src}
                  srcset={project.img.map(({ src }) => ({ src }))}
                  alt={project.title}
                />
              </Grid>
            )}
            <Grid size={{ xs: 12, sm: project.img.length > 0 ? 6 : 12 }}>
              <IText center>{project.details}</IText>
            </Grid>
          </Grid>

          <Box>
            <ITextIcon
              textcolor="primary.main"
              disableStyle
              bolder
              onClick={() => navigate("/portifolio")}
            >
              Learn More
            </ITextIcon>
          </Box>
        </ICard>
      )}

      <Box className="flex justify-center py-[1em]">
        <ITextIcon
          onClick={() => navigate("/portifolio")}
          sx={{ borderRadius: "50px" }}
        >
          {section.home.cta}
        </ITextIcon>
      </Box>
    </ISection>
  );
};

export default OurWork;
