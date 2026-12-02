import { AdsCard, ISection, IText, ITextIcon } from "../../../iui/i-material";
import type { listProps } from "../../../iui/i-material";
import { Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

interface AdsProps {
  list: listProps[]; // a list of services, shared with AdsCard
}

// BUG FIX: props were typed as `itemType` (a single service), so `list`
// did not exist on it. They now use AdsProps.
const AdsSection = ({ list }: AdsProps) => {
  const navigate = useNavigate();
  const color = "text.primary";

  return (
    <ISection title="Our Service">
      <>
        <Box className=" flex flex-col gap-[2em]">
          <IText style="title" color={color} center smAlign="left">
            Explore Our Services
          </IText>
          <IText color={color} center smAlign="left">
            Here are our services that help in decision making and publication
            readiness.
          </IText>
        </Box>
        {/* `disableTyle` removed: AdsCard has no such prop */}
        <AdsCard list={list} />
        <Box className="">
          <ITextIcon
            onClick={() => navigate("service")}
            sx={{ borderRadius: "50px" }}
          >
            View More
          </ITextIcon>
        </Box>
      </>
    </ISection>
  );
};

export default AdsSection;
