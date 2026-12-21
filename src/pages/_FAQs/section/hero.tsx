import { useState } from "react";
import { Box, Collapse } from "@mui/material";
import { IBgImage, IForm, IText } from "../../../iui/i-material";
import type { FormImputProps } from "../../../iui/i-material";
import { QuestionMark } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import type { FaqCategory } from "./ads";
import faqBackground from "../../../assets/webuse/african-american-woman-with-checkpoint-symbol.webp";

type HeroData = {
  title: string;
  hero_banner: {
    title: string;
    sub_text: string;
  };
  call_to_action?: unknown; // not used on this page
  accordion_sections: FaqCategory[];
};

const Hero = ({ data }: { data: HeroData }) => {
  const navigate = useNavigate();
  const { title, hero_banner, accordion_sections } = data;

  const links = [
    { label: "Support Center", link: "render/support" },
    { label: "Policy", link: "render/policy" },
    { label: "Terms", link: "render/terms" },
    { label: "Contact Us", link: "contact" },
  ];

  const formQuestion: FormImputProps = [
    {
      xs: 12,
      name: "question",
      placeholder: "Type Your Question",
      fieldText: "Submit a Question",
      type: "text",
      rows: 4,
      multiline: true,
    },
  ];

  return (
    <Box className="py-[2em] px-[1em]">
      <IBgImage img={faqBackground}>
        <Box className=" flex gap-[1em] items-center">
          <Box className=" aspect-[1/1] h-[4em]">
            <QuestionMark sx={{ fontSize: "4em" }} />
          </Box>
          <IText style="title">{title}</IText>
        </Box>
        <Box className=" my-[4em]">
          <IText style="title" center smAlign="left">
            {hero_banner.title}
          </IText>
          <IText center smAlign="left">
            {hero_banner.sub_text}
          </IText>
        </Box>
      </IBgImage>
      <Questions list={accordion_sections} />

      <Box className="">
        <IText center bold>
          If your question is not answered please, submit to us
        </IText>
        <IForm formInput={formQuestion} message="FAQs" />

        <IText style="title">Find More Help</IText>
        <Box className=" flex flex-col gap-[0.5em]">
          {links.map((item, i) => (
            <Box
              key={i}
              className=" w-fit pl-[1em]"
              onClick={() => navigate(item.link)}
            >
              <IText color="primary.main">{item.label}</IText>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

const Questions = ({ list }: { list: FaqCategory[] }) => {
  const [expand, setExpand] = useState<string | null>(null);

  // Clicking the open category now closes it (before, it never could)
  const hundleExpand = (key: string) => {
    setExpand(expand === key ? null : key);
  };

  return (
    <Box className="p pb-[2em]">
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
          <Box className="rounded-[2em]" sx={{ boxShadow: "0 5px #1212125c" }}>
            <Collapse in={expand === item.category} timeout={800}>
              {item.questions.map((qs) => (
                <Box
                  key={qs.question} // was key={qs}, an object
                  sx={{ cursor: "unset" }}
                  // clicks on an answer should not close the category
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
  );
};

export default Hero;
