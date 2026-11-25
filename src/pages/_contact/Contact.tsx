import { lazy } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Call,
  Email,
  Facebook,
  LinkedIn,
  WhatsApp,
  YouTube,
} from "@mui/icons-material";

import type {FormImputProps} from "../../iui/i-material"

const AdsSection = lazy(() => import("./pages/AdsSection"));
const HeroSection = lazy(() => import("./pages/HelloSection"));
const DetailSection = lazy(() => import("./pages/details"));

interface ContactProps {
  ads?: boolean;
}

const Contact = ({ ads }: ContactProps) => {
  const dataset = useOutletContext() as any;
  const contacts = dataset.pages.contacts;

  const iconPack = (size?: number) => {
    const iconsize = { fontSize: `${size ?? "initial"}em` };
    const icons = [
      { name: "WhatsApp", icon: <WhatsApp sx={iconsize} /> },
      { name: "Call", icon: <Call sx={iconsize} /> },
      { name: "Email", icon: <Email sx={iconsize} /> },
      { name: "Facebook", icon: <Facebook sx={iconsize} /> },
      { name: "YouTube", icon: <YouTube sx={iconsize} /> },
      { name: "LinkedIn", icon: <LinkedIn sx={iconsize} /> },
    ];
    return icons;
  };
  


  const cleanContact = contacts.map((contact : any)=>{
    const name = contact.name.toLowerCase()
    const icons = iconPack(4)
    const icon = icons.find(i => i.name.toLowerCase() == name)
    return {...contact, icon:icon?.icon}

  })


  const formInput  = [
    {
      name: "name",
      placeholder: "Enter Your Full Name ",
      type: "text",
      required: true,
      rows: 1,
      fieldText: "Enter Your Name",
      xs: 12,
      sm: 6,
    },
    {
      name: "phone",
      placeholder: "Enter Active Phone Number ",
      type: "phone",
      required: true,
      rows: 1,
      fieldText: "WhatsApp or Call Number",
      xs: 12,
      sm: 6,
    },
    {
      name: "email",
      placeholder: "Enter Email e.g example@email.com",
      type: "email",
      required: true,
      rows: 1,
      fieldText: "Enter Your Email",
      xs: 12,
      sm: 12,
    },

    {
      name: "message",
      placeholder: "Leave Message",
      type: "text",
      required: false,
      rows: 4,
      multiline: true,
      fieldText: "Send Your Message",
      xs: 12,
      sm: 12,
    },
  ] as FormImputProps;

  if (ads) return <AdsSection contacts={cleanContact}  />;

  return (
    <>
      <HeroSection />
      <DetailSection formImput={formInput} contact={contacts}/>
    </>
  );
};

export default Contact;
