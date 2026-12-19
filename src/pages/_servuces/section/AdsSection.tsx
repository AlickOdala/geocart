import { AdsCard, ISection, IText, ITextIcon } from "../../../iui/i-material";
import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

interface AdsProps {
  data: {
    services: { title: string; desc: string; cover: string }[];
    sections: { services: { home: { title: string; desc: string; cta: string } } };
  };
}

const AdsSection = ({ data }: AdsProps) => {
  const services = data.services;
  const sections = data.sections;
  const navigate = useNavigate();
  const color = "text.primary";

  const { title, desc, cta } = sections.services.home;
  const featuredServices = services.slice(0, 2).map((service) => ({
    ...service,
    img: service.cover,
  }));

  return (
    <ISection title="Our Service">
      <>
        <Box className=" flex flex-col gap-[2em]">
          <IText style="title" color={color} center smAlign="left">
            {title}
          </IText>
          <IText color={color} center smAlign="left">
            {desc}
          </IText>
        </Box>
        <Box className="">
          <AdsCard list={featuredServices} />
        </Box>

        <Box className="">
          <ITextIcon
            onClick={() => navigate("service")}
            sx={{ borderRadius: "50px" }}
          >
            {cta}
          </ITextIcon>
        </Box>
      </>
    </ISection>
  );
};

export default AdsSection;
