import { lazy, useRef } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Call,
  Email,
  Facebook,
  LinkedIn,
  WhatsApp,
  YouTube,
} from "@mui/icons-material";

import type { FormImputProps } from "../../iui/i-material";

const AdsSection = lazy(() => import("./pages/AdsSection"));
const HeroSection = lazy(() => import("./pages/HelloSection"));
const DetailSection = lazy(() => import("./pages/details"));

interface ContactProps {
  ads?: boolean;
}

const formInput = [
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

const Contact = ({ ads }: ContactProps) => {
  const dataset = useOutletContext<any>();
  const viewRef = useRef<HTMLDivElement>(null);
  const pages = dataset.pages;
  const contacts = pages.contacts;
  const section = pages.sections.contact;

  const cleanContact = contacts.map((contact: any) => {
    const name = contact.name.toLowerCase();
    const icons = iconPack(4);
    const icon = icons.find((i) => i.name.toLowerCase() == name);
    return { ...contact, icon: icon?.icon };
  });
  const handleRef = () => {
    viewRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (ads) return <AdsSection dateset={dataset} handleContact={cleanContact} />;

  return (
    <>
      <HeroSection data={section} setView={handleRef} />
      <DetailSection ref={viewRef} formImput={formInput} contact={contacts} />
    </>
  );
};

export default Contact;
