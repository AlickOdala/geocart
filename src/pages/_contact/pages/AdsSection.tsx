import React from "react";
import {
  ICard,
  IContactButton,
  IForm,
  ISection,
  IText,
  IBgImage,
} from "../../../iui/i-material";
import { Box } from "@mui/material";
import { WhatsApp } from "@mui/icons-material";

type contactsTypes = {
  name: string;
  link: string;
  icon: React.ReactNode;
};

interface AdsProps {
  contacts: contactsTypes;
}

const AdsSection = ({ contacts }: AdsProps) => {
  const formInput = [
    {
      name: "name",
      placeholder: "Enter Your Full Name ",
      type: "text",
      required: true,
      rows: 1,
      fieldText: "Enter Your Name",
      xs: 12,
      sm: 7,
    },
    {
      name: "email",
      placeholder: "Enter Email e.g example@email.com",
      type: "email",
      required: true,
      rows: 1,
      fieldText: "Enter Your Email",
      xs: 12,
      sm: 7,
    },
    {
      name: "phone",
      placeholder: "Enter Active Phone Number ",
      type: "phone",
      required: true,
      rows: 1,
      fieldText: "WhatsApp or Call Number",
      xs: 12,
      sm: 7,
    },
    {
      name: "message",
      placeholder: "Leave Message",
      type: "text",
      required: false,
      rows: 4,
      fieldText: "Send Your Message",
      multiline: true,
      xs: 12,
      sm: 7,
    },
  ];

  return (
    <ISection title="Our Contacts" disableGitter>
      <IBgImage>
        <Box className="flex flex-col gap-[3em] px-[1em] pt-[1px]">
          <Box className="sm:px-[5em]">
            <IText style="title" center smAlign="left" color="primary.light">
              Get In Touch, & Contact Us to Day.
            </IText>
            <IText center smAlign="left" fm={2}>
              Contact Our team Today, get support and request Geospatial
              asistant.
            </IText>
          </Box>

          <Box sx={{ mx: { sm: "5%" } }} className=" flex flex-col gap-[4em]">
            <IForm formInput={formInput} message="Contact" />

            <Box className="flex flex-col gap-[2em]">
              <IText center style="title" smAlign="left">
                You Can Contact Us Direct
              </IText>
              <Box className="items-center flex">
                {contacts.map((item: contactsTypes, i: number) => {
                  const { icon, link, name } = item;
                  return (
                    <IContactButton i={i} url={link}>
                      {icon}
                      {name}
                    </IContactButton>
                  );
                })}
              </Box>
            </Box>
          </Box>
        </Box>
      </IBgImage>
    </ISection>
  );
};

export default AdsSection;
