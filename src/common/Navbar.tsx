import {
  type Dispatch,
  type RefObject,
  type SetStateAction,
  useEffect,
  useState,
} from "react";
import {
  AppBar,
  IconButton,
  Menu as MuiMenu,
  MenuItem,
  Stack,
  Toolbar,
  Slide,
  useTheme,
  useMediaQuery,
  Typography,
} from "@mui/material";

import {
  Menu,
  Build,
  Info,
  Home,
  Call,
  WhatsApp,
  Facebook,
  LinkedIn,
  MoreVert,
} from "@mui/icons-material";
import { useLocation, useNavigate } from "react-router-dom";
import { IIcon, IText } from "../iui/i-material";
import Geocart from "./geocart";

type ContactLink = {
  name: string;
  link: string;
};

const socialIcons: Record<string, React.ReactNode> = {
  WhatsApp: <WhatsApp />,
  Facebook: <Facebook />,
  LinkedIn: <LinkedIn />,
};

const HideOnScroll = ({
  children,
  scrollTarget,
}: {
  children: React.ReactElement;
  scrollTarget: RefObject<HTMLDivElement | null>;
}) => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = scrollTarget.current;
    if (!target) return;

    let previousScrollTop = target.scrollTop;
    const handleScroll = () => {
      const currentScrollTop = target.scrollTop;

      if (currentScrollTop <= 0) {
        setHidden(false);
      } else if (currentScrollTop > previousScrollTop) {
        setHidden(true);
      } else if (currentScrollTop < previousScrollTop) {
        setHidden(false);
      }

      previousScrollTop = currentScrollTop;
    };

    target.addEventListener("scroll", handleScroll, { passive: true });
    return () => target.removeEventListener("scroll", handleScroll);
  }, [scrollTarget]);

  return (
    <Slide appear={false} direction="down" in={!hidden}>
      {children}
    </Slide>
  );
};
const Navbar = ({
  openSlide,
  contacts,
  scrollTarget,
}: {
  openSlide: Dispatch<SetStateAction<boolean>>;
  contacts: ContactLink[];
  scrollTarget: RefObject<HTMLDivElement | null>;
}) => {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.only("xs"), { noSsr: true });
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [socialAnchor, setSocialAnchor] = useState<HTMLElement | null>(null);

  const menu = [
    { label: "Home", icon: <Home />, path: "/" },
    { label: "Contacts", icon: <Call />, path: "/contact" },
    { label: "About", icon: <Info />, path: "/about" },
    { label: "Services", icon: <Build />, path: "/service" },
  ];
  const visibleMenu = menu.filter(({ path }) => {
    const isActivePage =
      path === "/"
        ? pathname === "/"
        : pathname === path || pathname.startsWith(`${path}/`);
    return !isActivePage;
  });

  const socialLinks = contacts.filter((contact) =>
    Object.hasOwn(socialIcons, contact.name),
  );

  return (
    <>
      <HideOnScroll scrollTarget={scrollTarget}>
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
              <IIcon
                disableStyle
                onClick={() => openSlide(true)}
                sx={{
                  flexDirection: "column",
                  gap: 0.1,
                  minWidth: 48,
                  px: 0.25,
                  py: 0.4,
                }}
              >
                <Menu />
                <Typography
                  component="span"
                  sx={{
                    fontSize: "0.58rem",
                    lineHeight: 1,
                    whiteSpace: "nowrap",
                    display: { xs: "block", sm: "none" },
                  }}
                >
                  {"Menu"}
                </Typography>
              </IIcon>

              <Geocart showName hideNameOnMobile />
            </Stack>
            <Stack
              className=" h-[2.8rem] xs:max-w-[70%] items-right pr-2 context-border"
              direction={"row"}
              spacing={{ sm: 2, md: 3 }}
            >
              {visibleMenu.map((item) => {
                if (isXs)
                  return (
                    <IIcon
                      key={item.path}
                      disableStyle
                      onClick={() => navigate(item.path)}
                      sx={{
                        flexDirection: "column",
                        gap: 0.1,
                        minWidth: 48,
                        px: 0.25,
                        py: 0.4,
                      }}
                    >
                      {item.icon}
                      <Typography
                        component="span"
                        sx={{
                          fontSize: "0.58rem",
                          lineHeight: 1,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.label}
                      </Typography>
                    </IIcon>
                  );
                return (
                  <IIcon
                    key={item.path}
                    disableStyle
                    onClick={() => navigate(item.path)}
                    sx={{ color: "text.primary", fontWeight: "bold" }}
                  >
                    <IText fm={0.7}>{item.label}</IText>
                  </IIcon>
                );
              })}
              {isXs ? (
                <>
                  <IconButton
                    aria-label="Open social media links"
                    aria-controls={socialAnchor ? "social-links-menu" : undefined}
                    aria-haspopup="true"
                    onClick={(event) => setSocialAnchor(event.currentTarget)}
                    sx={{ color: "text.primary" }}
                  >
                    <MoreVert />
                  </IconButton>
                  <MuiMenu
                    id="social-links-menu"
                    anchorEl={socialAnchor}
                    open={Boolean(socialAnchor)}
                    onClose={() => setSocialAnchor(null)}
                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                    transformOrigin={{ vertical: "top", horizontal: "right" }}
                  >
                    {socialLinks.map((contact) => (
                      <MenuItem
                        key={contact.name}
                        component="a"
                        href={contact.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setSocialAnchor(null)}
                      >
                        <Stack direction="row" spacing={1} alignItems="center">
                          {socialIcons[contact.name]}
                          <span>{contact.name}</span>
                        </Stack>
                      </MenuItem>
                    ))}
                  </MuiMenu>
                </>
              ) : (
                <Stack className=" items-center" direction="row" spacing={2}>
                  {socialLinks.map((contact) => (
                    <IconButton
                      key={contact.name}
                      component="a"
                      href={contact.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={contact.name}
                      sx={{ color: "text.primary" }}
                    >
                      {socialIcons[contact.name]}
                    </IconButton>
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
