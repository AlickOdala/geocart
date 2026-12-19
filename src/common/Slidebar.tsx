import { Box, Drawer, Stack, useTheme, useMediaQuery } from "@mui/material";
import {
  Book,
  Build,
  Close,
  Gavel,
  Help,
  NotificationImportant,
  Policy,
  School,
  SupportAgent,
} from "@mui/icons-material";
import { useState, type Dispatch, type SetStateAction } from "react";
import {
  ICard,
  IIcon,
  IMenu,
  ISection,
  IText,
  ITextIcon,
} from "../iui/i-material";

type ListProps = {
  id: number;
  name: string;
  link: string;
  icon: React.ReactNode;
};
const top: ListProps = [
  { id: 1, name: "Services", link: "/service", icon: <Build /> },
  { id: 2, name: "Courses", link: "/course", icon: <School /> },
  { id: 3, name: "Support", link: "/render/support", icon: <SupportAgent /> },
  { id: 3, name: "Portifolio", link: "/portifolio", icon: <Book /> },
  { id: 4, name: "Policy", link: `/render/${"policy"}`, icon: <Policy /> },
  { id: 5, name: "Terms", link: "/render/terms", icon: <Gavel /> },
  { id: 6, name: "FAQ", link: "/render/faq", icon: <Help /> },
];

const Slidebar = ({
  open,
  setClose,
}: {
  open?: boolean;
  setClose: Dispatch<SetStateAction<boolean>>;
}) => {
  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.only("xs"), { noSsr: true });

  return (
    <Box className="" sx={{}}>
      <Drawer
        onClick={() => setClose(!open)}
        open={open}
        className=" "
        variant="temporary"
        sx={{
          //zIndex: (theme) => theme.zIndex.appBar * 2,
          width: "100%",
        }}
      >
        <Stack
          className="  relative h-screen overflow-y-auto overflow-x-hidden p-[1em]"
          sx={{
            bgcolor: "gray.500",
            width: { xs: "100vw", sm: "30vw" },
            height: "100%",
          }}
          spacing={4}
        >
          <Box
            className="dbg"
            sx={{
              display: "flex",
              justifyContent: "right",
              position: "sticky",
            }}
          >
            <Box className="dbg relative flex w-fit">
              <IIcon className="  w-fit">
                <Close />
              </IIcon>
            </Box>
          </Box>
          <Box>
            <Box
              className="auto rounded-[2em] py-[2em] px-[2em] items-center flex"
              sx={{ width: { xs: "90%" }, border: "2px solid #2090c48e" }}
            >
              <IMenu list={top} sx={{ width: "100%" }} className="w-full" />
            </Box>
          </Box>

          <ISection disableGitter sx={{padding:0}}>
            <>
              <ICard>
                <>
                  <ITextIcon disableStyle>
                    <>
                      <NotificationImportant />
                      Nofications
                    </>
                  </ITextIcon>
                  <Box className=" items-center justify-center flex gap-4">
                    <School sx={{ fontSize: "8em" }} />
                    <IText bold>Online Class Sessions</IText>
                  </Box>
                </>
              </ICard>

              <Box className=" gap-[1em] flex flex-col">
                <IText bold className="pl-[1em] italic underline">
                  Up Next
                </IText>
                <ITextIcon className="py-[1.5em] w-full">
                  Introduction to GIS
                </ITextIcon>
              </Box>
            </>
          </ISection>
        </Stack>
      </Drawer>
    </Box>
  );
};

export default Slidebar;
