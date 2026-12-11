import { Box } from "@mui/material";
import { ISectionBlock, IText } from "../../../iui/i-material";

import type { PagesData } from "../about";

const Goals = ({ goals, sections, id }: [PagesData, { id?: string }]) => {
  return (
    <Box className=" pt-[4em] px-[1em] pb-[2em]" id={id}>
      <IText style="title" fx={1.5} color="primary.main">
        {sections.goals.title}
      </IText>
      <IText fx={1}>{goals.overall_goal}</IText>
      <IText fx={1}>{goals.ambition}</IText>
      <Box className="flex flex-col gap-[0.8em] pt-[0.5em]">
        {goals.objectives.map((o, i) => (
          <Box key={o.point} className="flex gap-[0.8em] items-start">
            <Box
              sx={{
                width: "1.4em",
                height: "1.4em",
                flexShrink: 0,
                mt: "0.2em",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "primary.main",
                color: "background.default",
                fontSize: "0.9em",
                fontWeight: "bold",
              }}
            >
              {i + 1}
            </Box>
            <Box>
              <IText bold fx={1}>
                {o.point}
              </IText>
              <IText>{o.desc}</IText>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Goals;
