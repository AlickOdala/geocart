import { Box, Grid } from "@mui/material";
import {
  IText,
  ICard,
  ISection,
  IButton,
  ITextIcon,
} from "../../../iui/i-material";
import { Insights, Map, School, LibraryBooks } from "@mui/icons-material";
import { useNavigate, useOutletContext } from "react-router-dom";

const tight = { className: "py-[0.15em]" };
const Ads = ({ section }: { section: string }) => {
  const dataset = useOutletContext<any>();
  const pages = dataset.pages.sections;
  const { title, desc } = section.home;
  const navigate = useNavigate();
  const iconSize = {
    fontSize: { xs: "2em" },
    color: "text.secondary",
  };

  const aboutText = [
    {
      text: "Deliver reliable spatial insight",
      icon: <Insights sx={iconSize} />,
    },
    { text: "Set a high standard in cartography", icon: <Map sx={iconSize} /> },
    { text: "Build local GIS capacity", icon: <School sx={iconSize} /> },
    {
      text: "Support research and development",
      icon: <LibraryBooks sx={iconSize} />,
    },
  ];

  const color = "text.primary";

  return (
    <ISection
      title={"About Us"}
      sx={{
        background: "linear-gradient(to bottom, #1c4658d9, transparent)",
        pt: "1em",
      }}
      color={color}
    >
      <>
        <Box className=" flex flex-col gap-[1em]">
          <Box className="">
            <IText style="title" center color="primary.main">
              {section.title}
            </IText>
            <IText bold center smAlign="left" className="underline">
              {title}!
            </IText>
            <IText center smAlign="left">
              {desc}
            </IText>
          </Box>
          <Box component={Grid} container className="" spacing={2}>
            <Box component={Grid} size={{ xs: 12, sm: 8 }} className="">
              {" "}
              <Box className=" flex gap-2 flex-wrap py-[1em] sm:w-[80%]">
                {Object.keys(pages).map((c: string) => {
                  const link =
                    c == "our_work"
                      ? "portifolio"
                      : c == "faq"
                        ? "about/render/faq"
                        : c == "service"
                          ? "service"
                          : "about";
                  return (
                    <ITextIcon
                      onClick={() => navigate(`/${link}`)}
                      disableStyle
                      bolder
                      textcolor="primary.main"
                    >
                      <IText props={tight}>
                        {" "}
                        {c.split("_").join(" ").toUpperCase()}
                      </IText>
                    </ITextIcon>
                  );
                })}
              </Box>
            </Box>
            <Box
              component={Grid}
              size={{ xs: 12, sm: 4 }}
              className=""
            >{aboutText.map((item, i) => (
              <Box className="flex items-center gap-2">
                {item.icon}
                <IText >
                  {item.text}
                </IText>
              </Box>
            ))}</Box>
          </Box>
        </Box>
      </>
    </ISection>
  );
};

export default Ads;
/**
 *  <Box className="">
            <IText>Learn More About</IText>{" "}
           
          </Box>
          <Grid
            container
            className=" h-auto p-[0.5em]"
            spacing={{ xs: 2, sm: 4, md: 6 }}
          >
            
            <Grid className="pt-[2em]  flex items-center" size={12}>
              <IButton
                onClick={() => navigate("about")}
                sx={{
                  border: "1px solid",
                  //borderRadius: "50px",
                  px: 2,
                  color: "primary.light",
                }}
                bgcolor="transparent"
              >
                Learn More
              </IButton>
            </Grid>
          </Grid>
 */
