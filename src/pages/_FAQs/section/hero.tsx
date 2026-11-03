import React, { useState } from "react";
import { Box, Collapse, IconButton } from "@mui/material";
import {
  IBgImage,
  IForm,
  IImage,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import { QuestionMark } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const Hero = ({ data }: { data: string }) => {
  const navigate = useNavigate();
  const { title, hero_banner, call_to_action, accordion_sections } = data;

  const links = [
    { label: "Support Center", link: "render/support" },
    { label: "Policy", link: "render/policy" },
    { label: "Terms", link: "render/terms" },
    { label: "Contact Us", link: "contact" },
  ];

  const formQuestion = [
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
  console.log(data);

  return (
    <Box className="py-[2em] px-[1em]">
      <IBgImage>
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

const Questions = ({ list }: { list: string }) => {
  const [expand, setExpand] = useState(null);

  const hundleExpand = (key: string) => {
    setExpand(expand !== key ? key : expand);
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
            <Collapse
              in={expand === item.category && expand !== null}
              timeout={800}
            >
              {item.questions.map((qs, i) => (
                <Box key={qs} sx={{ cursor: "unset" }}>
                  <Box className=" red px-[1.5em] sm:px-[4em] pb-[2em]" sx={{}}>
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
