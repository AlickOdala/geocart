import { useState } from "react";
import { ISection, IText, ITextIcon } from "../../../iui/i-material";
import { Box, Collapse } from "@mui/material";
import { QuestionMark } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export type FaqQuestion = {
  question: string;
  answer: string;
};

export type FaqCategory = {
  category: string;
  questions: FaqQuestion[];
};

const Ads = ({ list }: { list: FaqCategory[] }) => {
  // Holds the open category name, or null when everything is closed
  const [expand, setExpand] = useState<string | null>(null);
  const navigate = useNavigate();

  // BUG FIX: the old version could never close a category once opened,
  // because it set `expand` back to itself. Now clicking again closes it.
  const hundleExpand = (key: string) => {
    setExpand(expand === key ? null : key);
  };

  return (
    <ISection title="FAQs">
      <>
        <IText style="title" center>
          Frequent Asked Questions
        </IText>
        <IText center>Find answers to your questions!</IText>
        <Box className="">
          {list.map((item, i) => (
            <Box
              key={i}
              className="mb-[1em] sm:mb-[2em]  red"
              onClick={() => hundleExpand(item.category)}
              sx={{ cursor: "pointer" }}
            >
              <Box
                className=" p-[1em] rounded-full pl-[2em]"
                sx={{ bgcolor: "#6a6a6a43" }}
              >
                <IText style="title">{item.category} </IText>
              </Box>
              <Box
                className="rounded-[2em]"
                sx={{ boxShadow: "0 5px #1212125c" }}
              >
                <Collapse in={expand === item.category} timeout={800}>
                  {item.questions.slice(0, 1).map((qs) => (
                    <Box
                      key={qs.question} // was key={qs}, an object
                      sx={{ cursor: "unset" }}
                      // stops clicks on the answer from closing the category
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Box className=" red px-[1.5em] sm:px-[4em] pb-[2em]">
                        <Box className=" flex">
                          <Box className="h-[2em] aspect-[1/1]  pt-2">
                            <QuestionMark />
                          </Box>
                          <IText bold color="secondary.main" className="">
                            {qs.question}
                          </IText>
                        </Box>

                        <IText className="pl-[2em]">{qs.answer} </IText>
                      </Box>
                    </Box>
                  ))}
                </Collapse>
              </Box>
            </Box>
          ))}
        </Box>

        <ITextIcon
          bgcolor="primary.light"
          onClick={() => navigate("render/faq")}
          disableStyle
        >
          Find More
        </ITextIcon>
      </>
    </ISection>
  );
};

export default Ads;

/*import { useState } from "react";
import { ISection, IText, ITextIcon } from "../../../iui/i-material";
import { Box, Collapse } from "@mui/material";
import { QuestionMark } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const Ads = ({ list }: { list: any }) => {
  const [expand, setExpand] = useState(null);
  const navigate = useNavigate();

  const hundleExpand = (key: string) => {
    setExpand(expand !== key ? key : expand);
  };

  return (
    <ISection title="FAQs">
      <>
        <IText style="title" center>
          Frequent Asked Questions
        </IText>
        <IText center>Find answers to your questions!</IText>
        <Box className="">
          {list.map((item, i) => (
            <Box
              key={i}
              className="mb-[1em] sm:mb-[2em]  red"
              onClick={() => hundleExpand(item.category)}
              sx={{ cursor: "pointer" }}
            >
              <Box
                className=" p-[1em] rounded-full pl-[2em]"
                sx={{ bgcolor: "#6a6a6a43" }}
              >
                <IText style="title">{item.category} </IText>
              </Box>
              <Box
                className="rounded-[2em]"
                sx={{ boxShadow: "0 5px #1212125c" }}
              >
                <Collapse
                  in={expand === item.category && expand !== null}
                  timeout={800}
                >
                  {item.questions.slice(0, 1).map((qs, i) => (
                    <Box key={qs} sx={{ cursor: "unset" }}>
                      <Box
                        className=" red px-[1.5em] sm:px-[4em] pb-[2em]"
                        sx={{}}
                      >
                        <Box className=" flex">
                          <Box className="h-[2em] aspect-[1/1]  pt-2">
                            <QuestionMark />
                          </Box>
                          <IText bold color="secondary.main" className="">
                            {qs.question}
                          </IText>
                        </Box>

                        <IText className="pl-[2em]">{qs.answer} </IText>
                      </Box>
                    </Box>
                  ))}
                </Collapse>
              </Box>
            </Box>
          ))}
        </Box>

        <ITextIcon
          bgcolor="primary.light"
          onClick={() => navigate("render/faq")}
          disableStyle
        >
          Find More
        </ITextIcon>
      </>
    </ISection>
  );
};

export default Ads;
*/
