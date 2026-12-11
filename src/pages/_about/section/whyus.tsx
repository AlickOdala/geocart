import { Box } from "@mui/material";
import { ISectionBlock, IText } from "../../../iui/i-material";

import type { PagesData } from "../about";

const Whyus = ({ why_choose_us, sections }: PagesData) => {
  return (
    <Box className=" px-[1em]">
      {" "}
      <ISectionBlock
        id="why-choose-us"
        title={sections.why_choose_us.title}
        height={{ xs: "80dvh", sm: "80dvh" }}
      >
        {why_choose_us.map((w) => (
          <Box key={w.title} className="flex flex-col pb-[0.4em]">
            <IText bold fx={1.05} color="secondary.main">
              {w.title}
            </IText>
            <IText fx={1}>{w.desc}</IText>
          </Box>
        ))}
      </ISectionBlock>
    </Box>
  );
};

export default Whyus;
