import React from "react";
import { Box, Stack } from "@mui/material";
import { SupportAgent } from "@mui/icons-material";
import { IForm, IText } from "../../../iui/i-material";
import { useOutletContext } from "react-router-dom";

const Support = () => {
  const database = useOutletContext() as any;
  const contacts = database.pages.contacts;

  const formInput = [
    {
      name: "name",
      type: "text",
      required: true,
      row: 1,
      xs: 12,
      fieldText: "Enter Your Name",
      sm: 7,
      placeholder: "Type here",
    },
    {
      name: "number",
      type: "text",
      required: true,
      row: 1,
      xs: 12,
      fieldText: "Enter Your Phone Number",
      sm: 7,
      placeholder: "Type here",
    },
    {
      name: "message",
      type: "text",
      required: true,
      rows: 4,
      xs: 12,
      fieldText: "Type Support Question or Assistance",
      sm: 7,
      placeholder: "Type Message",
      multiline: true,
    },
  ];

  const data = {
    name: "Support",
    icon: <SupportAgent sx={{ fontSize: "4em" }} />,
    hero: "Support Center",
    heromesage:
      "We're here to help you with Services, training, and technical questions.",
    que: {
      "Techinical Support": "We help issues with maps, GIS, tools or data.",
      "Training Support": "Help with courses, workshops or individual coaching",
      "Account and Billing": "Direct payments, Invoices or account queries.",
      "General Inquireis":
        "Request for Partinership, collaboration or other question",
    },
  };

  const { name, icon, hero, heromesage, que } = data;
  return (
    <Box className=" px-[1em] pt-[2em] ">
      <Box className=" flex items-center gap-[2em]">
        <Box className=" h-[4em] aspect-[1/1]">{icon}</Box>
        <IText style="title">{name} Page</IText>
      </Box>
      <Box className=" h-[20dvh] flex flex-col justify-around">
        <IText bold style="title" fm={2}>
          {hero}
        </IText>
        <IText>{heromesage}</IText>
      </Box>
      <Stack>
        {Object.entries(que).map(([key, value], i) => (
          <Box key={i} className="">
            <IText style="title" className="underline">
              {key}
            </IText>
            <IText className="pl-[1em]">{value}</IText>
          </Box>
        ))}
      </Stack>
      <Box className=" pt-[2em]">
        <IText style="title">FAQs</IText>
      </Box>
      <Box className=" pt-[2em]">
        <IText style="title">Contacts</IText>
        <IText>Contact us through one of our methods.</IText>
        <Stack className=" ">
          {contacts.map((item) => (
            <Box className=" pl-[1em]">
              <IText style="title" >
                {item.name}
              </IText>
              <IText className="pl-[1rem]">{item.contact}</IText>
            </Box>
          ))}
        </Stack>
        <Box
          className=" pt-[2em] gap-[2em] justify-center items-center"
          sx={{}}
        >
          <IText style="title">Or Submit Support Request</IText>
          <IForm formInput={formInput} message="Support Request" />
        </Box>
        <IText>We Respond within 24 hours on weekdays</IText>
      </Box>
    </Box>
  );
};

export default Support;
