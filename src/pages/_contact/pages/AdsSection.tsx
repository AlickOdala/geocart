import {
  IContactButton,
  IForm,
  ISection,
  IText,
  IBgImage,
  ITextIcon,
  AdsCard,
} from "../../../iui/i-material";
import { Box, Grid } from "@mui/material";
import type { FormImputProps } from "../../../iui/i-material";
import { useNavigate } from "react-router-dom";
import contactBackground from "../../../assets/webuse/travel-set-with-magnifying-glass-map.webp";

type contactsTypes = {
  name: string;
  link: string;
  icon: React.ReactNode;
};

interface AdsProps {
  dateset: Record<contactsTypes>;
  handleContact: Record<string, any>;
}
//==============================================================================
const formInput: FormImputProps = [
  {
    name: "name",
    placeholder: "Enter Your Full Name ",
    type: "text",
    required: true,
    rows: 1,
    fieldText: "Enter Your Name",
    xs: 12,
    sm: 5,
  },
  {
    name: "email",
    placeholder: "Enter Email e.g example@email.com",
    type: "email",
    required: true,
    rows: 1,
    fieldText: "Enter Your Email",
    xs: 12,
    sm: 5,
  },
  {
    name: "phone",
    placeholder: "Enter Active Phone Number ",
    type: "phone",
    required: true,
    rows: 1,
    fieldText: "WhatsApp or Call Number",
    xs: 12,
    sm: 10,
  },
  {
    name: "message",
    placeholder: "Leave Message",
    type: "text",
    required: false,
    rows: 6,
    fieldText: "Send Your Message",
    multiline: true,
    xs: 12,
    sm: 10,
  },
];

//==============================================================================

const AdsSection = ({ dateset, handleContact }: AdsProps) => {
  const pages = dateset.pages;
  const sections = pages.sections.contact.home;
  const navigate = useNavigate();

  const { title, desc, cta } = sections;


  return (
    <ISection title="Our Contacts" disableGitter sx={{px:"0em !important"}}>
      <IBgImage
        img={contactBackground}
        parallax
        blur={2}
        opacity={0.5}
        height="100%"
      >
        <Box className="flex flex-col gap-[3em] px-[1em] pt-[1px]">
          <Box className=" flex flex-col gap-[2em]">
            <IText style="title" center smAlign="left">
              {title}
            </IText>
            <IText center smAlign="left">
              {desc}
            </IText>
          </Box>

          <Box sx={{ mx: { sm: "5%" } }} className=" flex flex-col gap-[4em]">
            <IForm formInput={formInput} message="Contact" />

            <Box className="flex flex-col gap-[2em]">
              <IText center style="title" smAlign="left">
                You Can Contact Us Direct
              </IText>
              <Box component={Grid} container spacing={2} className="items-center flex">
                {handleContact.map((item: any, i: number) => {
                  const { icon, link, name } = item;
                  return (
                    <Box className="" component={Grid} size={4}>
                      <IContactButton i={i} url={link}>
                      {icon}
                      {name}
                    </IContactButton>
                    </Box>
                    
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
