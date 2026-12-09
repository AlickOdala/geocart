import { AdsCard, ISection, IText, ITextIcon } from "../../../iui/i-material";
import type { listProps } from "../../../iui/i-material";
import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

interface AdsProps {
  data: Record<string, any>; // a list of services, shared with AdsCard
}

// BUG FIX: props were typed as `itemType` (a single service), so `list`
// did not exist on it. They now use AdsProps.
const AdsSection = ({ data }: AdsProps) => {
  const services = data.services;
  const sections = data.sections;
  const navigate = useNavigate();
  const color = "text.primary";

  const { title, desc, cta } = sections.services.home;
  // const {};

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
          <AdsCard list={services.slice(0, 2)} ref={"service"} />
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
