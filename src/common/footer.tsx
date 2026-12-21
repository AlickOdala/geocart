import { Box, Grid, IconButton, Stack } from "@mui/material";
import Geocart from "./geocart";
import { ICard, IContactButton, IText } from "../iui/i-material";
import {
  Email,
  Instagram,
  Person,
  X,
  YouTube,
  ArrowBack,
  Build,
  Close,
  Gavel,
  Help,
  NotificationAdd,
  NotificationImportant,
  Policy,
  School,
  SupportAgent,
  Menu,
  Groups,
  Info,
  Home,
  Call,
  WhatsApp,
  Facebook,
  LinkedIn,
} from "@mui/icons-material";
import { useLoaderData, useNavigate } from "react-router-dom";
import appdata from "../_data/GeoCartData.json";

type ListProps = {
  name: string;
  link: string;
  icon: React.ReactNode;
};

const menuIcon = {
  fontSize: { xs: "1em", sm: "1.3em" },
};

const menu = [
  { label: "Home", icon: <Home sx={menuIcon} />, link: "/" },
  { label: "Contacts", icon: <Call sx={menuIcon} />, link: "contact" },
  { label: "About", icon: <Info sx={menuIcon} />, link: "about" },
  { label: "Team", icon: <Groups sx={menuIcon} />, link: "team" },
  { label: "Services", link: "/service", icon: <Build sx={menuIcon} /> },
  { label: "Courses", link: "/course", icon: <School sx={menuIcon} /> },
  { label: "Support", link: "/support", icon: <SupportAgent sx={menuIcon} /> },
  { label: "Policy", link: "/policy", icon: <Policy sx={menuIcon} /> },
  { label: "Terms", link: "/terms", icon: <Gavel sx={menuIcon} /> },
  { label: "FAQ", link: "/faq", icon: <Help sx={menuIcon} /> },
];

const size = {
  fontSize: { xs: "3em", sm: "4em" },
};

const socialMedia = [
  { label: "WhatsApp", icon: <WhatsApp sx={size} />, link: "link" },
  { label: "Facebook", icon: <Facebook sx={size} />, link: "link" },
  { label: "LinkedIn", icon: <LinkedIn sx={size} />, link: "link" },
  { label: "Info", icon: <Info sx={size} />, link: "link" },
  { label: "Email", icon: <Email sx={size} />, link: "link" },
  { label: "Call", icon: <Call sx={size} />, link: "link" },
];

const Footer = ({ dataset }: { dataset: any }) => {
  const navigate = useNavigate();

  const contacts = dataset.pages.contacts;

  const cleaned = contacts.map((contact, i) => {
    const name = contact.name.toLowerCase();
    const icon = socialMedia.find((i) => i.label.toLowerCase() == name);

    return { ...contact, icon: icon.icon };
  });

  return (
    <Box
      className="relative p-[2em] pt-[4em]"
      sx={{ bgcolor: "#121212", height: "full" }}
    >
      <Grid container className="h-full" spacing={2}>
        <Grid className="" size={{ xs: 12, sm: 6 }}>
          <Geocart showName />
          <Box className="">
            <ICard sx={{ px: { xs: 1, sm: 2 } }}>
              <Stack
                className=" flex-wrap"
                direction="row"
                sx={{ columnGap: 2, rowGap: 2 }}
              >
                {menu.map((item) => (
                  <Box className="" sx={{ width: { xs: "40%" } }}>
                    <IconButton
                      onClick={() => navigate(item.link)}
                      className=" flex flex-row gap-[0.5em]"
                      sx={{ borderRadius: "unset", color: "white", pt: 0 }}
                    >
                      {item.icon}
                      <IText fm={1.5} fx={0.6}>
                        {item.label}
                      </IText>
                    </IconButton>
                  </Box>
                ))}
              </Stack>
            </ICard>
          </Box>
        </Grid>
        <Grid className="pt-8" size={{ xs: 12, sm: 6 }}>
          <Box className="pl-[2em]" sx={{}}>
            <IText bold>Start Chat</IText>
          </Box>

          <Box
            component={Grid}
            container
            spacing={{ xs: 2, sm: 2 }}
            className=" "
            //direction={{ xs: "row", sm: "column" }}
          >
            {cleaned.map((item) => (
              <Box component={Grid} className="" size={4}>
                <IContactButton url={item.link}>
                  {item.icon} {item.name}
                </IContactButton>
              </Box>
            ))}
          </Box>
        </Grid>
        <Grid className=" h-[8em]" size={12}>
          <Box className="items-center justify-center">
            <IText center style="caption">
              All Rights Reserved . Infinity Digital Ink
            </IText>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

/**
 *
 */
export default Footer;
