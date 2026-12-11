import { Box } from "@mui/material";

import { useNavigate } from "react-router-dom";
import { IText, ISectionBlock } from "../../../iui/i-material";

import type { PagesData } from "../about";

// TODO: change these two to match your routes
const TEAM_PATH = "/team";
const FAQ_PATH = "/faq";

interface AboutProps {
  dataset: { pages: PagesData };
  ref?: any;
  id?: string;
}

// ---------- one section of the page: title + information ----------

const Hero = ({ dataset, ref, id }: AboutProps) => {
  const navigate = useNavigate();

  const { sections, about} =
    dataset.pages;

  return (
    <Box ref={ref} id={id}>
      <Box className="px-[1em]">
        <ISectionBlock
          height={{ xs: "60dvh", sm: "80dvh" }}
          id="about"
          title={sections.about.title}
        >
          {about.details.map((text, i) => (
            <IText key={i}>{text}</IText>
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
        </ISectionBlock>
        <Box
          sx={{
            borderTop: "1px solid #5896c855",
            pt: "1.5em",
            pb: "1.5em",
          }}
        >
        
        </Box>
      </Box>
    </Box>
  );
};

export default Hero;