import { useEffect, type Dispatch, type SetStateAction } from "react";
import {
  AppBar,
  Box,
  IconButton,
  Stack,
  Toolbar,
  Slide,
  useScrollTrigger,
  useTheme,
  useMediaQuery,
  NoSsr,
  Typography,
} from "@mui/material";

import {
  Menu,
  Groups,
  Info,
  Home,
  Call,
  WhatsApp,
  Facebook,
  LinkedIn,
} from "@mui/icons-material";
import { useMatch, useNavigate } from "react-router-dom";
import { IIcon } from "../iui/i-material";
import Geocart from "./geocart";

const HideOnScroll = ({ children }: { children: React.ReactElement }) => {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
};
const Navbar = ({
  openSlide,
}: {
  openSlide: Dispatch<SetStateAction<boolean>>;
}) => {
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.only("xs"), { noSsr: true });
  const isHome = useMatch("/");
  const navigate = useNavigate();

  const menu = [
    { label: "Home", icon: <Home />, link: () => navigate("/") },
    { label: "Contacts", icon: <Call />, link: () => navigate("contact") },
    { label: "About", icon: <Info />, link: () => navigate("about") },
    { label: "Team", icon: <Groups />, link: () => navigate("team") },
  ];

  const socialMedia = [
    { labal: "WhatsApp", icon: <WhatsApp />, link: "link" },
    { labal: "Facebook", icon: <Facebook />, link: "link" },
    { labal: "LinkedIn", icon: <LinkedIn />, link: "link" },
    { labal: "Info", icon: <Info />, link: "link" },
  ];
  const sx = {
    geo: {
      fontSize: { xs: "1em", sm: "1.3em" },
      fontWeight: "bolder",
      letterSpacing: "-0.02em",
      TextAlign: "center",
      color: "primary.main",
    },
    cart: {
      fontSize: { xs: "1em", sm: "1.3em" },
      fontWeight: "bolder",
      letterSpacing: "-0.02em",
      TextAlign: "center",
      color: "secondary.main",
    },
  };

  const icons = socialMedia.filter((i) => i.labal.toLowerCase() !== "info");

  return (
    <>
      <HideOnScroll>
        <AppBar
          position="fixed"
          elevation={0}
          sx={{
            "& .MuiAppBar-paper": { bgcolor: "background.default" },
            bgcolor: "background.default",
          }}
        >
          <Toolbar
            disableGutters
            className="gap-2 p-2 justify-between relative box-border overflow-hidden"
          >
            <Stack
              className=" h-[2.8rem] max-w-[40%] box-context relative items-center"
              direction={"row"}
              spacing={{ sm: 2, md: 3 }}
            >
              <IIcon disableStyle onClick={() => openSlide(true)}>
                <Menu />
              </IIcon>

              <Geocart />
            </Stack>
            <Stack
              className=" h-[2.8rem] xs:max-w-[70%] items-right pr-2 context-border"
              direction={"row"}
              spacing={{ sm: 2, md: 3 }}
            >
              {menu.map((icon, i) => {
                if (md)
                  return (
                    <IIcon key={i} disableStyle onClick={icon.link}>
                      {icon.icon}{" "}
                    </IIcon>
                  );
                return (
                  <IIcon
                    disableStyle
                    onClick={icon.link}
                    sx={{ color: "text.primary", fontWeight: "bold" }}
                  >
                    {icon.label}
                  </IIcon>
                );
              })}
              {!md && (
                <Stack className=" items-center" direction="row" spacing={2}>
                  {icons.map((icon, i) => (
                    <IIcon key={i}>{icon.icon}</IIcon>
                  ))}
                </Stack>
              )}
            </Stack>
          </Toolbar>
        </AppBar>
      </HideOnScroll>
    </>
  );
};

export default Navbar;
