import React from "react";
import {
  IBgImage,
  ICard,
  IForm,
  IImage,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import { Box, Grid, useMediaQuery, useTheme } from "@mui/material";
import { motion } from "framer-motion";

interface ServiceProps {
  list: any;
}

const formInput = [
  {
    name: "name",
    placeholder: "Name",
    type: "text",
    required: true,
    fieldText: "Enter Name",
    xs: 12,
    sm: 6,
  },
  {
    name: "phone",
    placeholder: "+265 888...",
    type: "text",
    required: true,
    fieldText: "Phone Number",
    xs: 12,
    sm: 6,
  },
  {
    name: "email",
    placeholder: "example@email.com...",
    type: "text",
    required: true,
    fieldText: "Phone Number",
    xs: 12,
  },
  {
    name: "message",
    placeholder: "example@email.com...",
    type: "text",
    required: true,
    fieldText: "Phone Number",
    xs: 12,
    multiline: true,
    rows: 4,
  },
];

const ServiceSection = ({ list }: ServiceProps) => {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.only("xs"), { noSsr: true });

  return (
    <ISection title="Services" disableGitter>
      <>
        <Box className="">
          <IText style="title">Services List</IText>
        </Box>
        <Box className="" sx={{}}>
          <Grid container>
            {list.map((item) => {
              return (
                <Grid size={12} className="">
                  <IBgImage height="100%" width="100%" img={item?.img}>
                    <Box
                      className="h-[92vh] sm:h-[92dvh] px-[1em] flex flex-col py-[2em]"
                      sx={{
                        scrollBehaviour: "smooth",
                        borderBottom: "0.5px solid #00b7f942",
                      }}
                    >
                      <Box
                        component={motion.div}
                        initial={{ y: 40, opacity: 0 }}
                        whileInView={{
                          y: 0,
                          opacity: 1,
                          transition: { delay: 0.3 },
                        }}
                        viewport={{ once: true }}
                        className=" m-auto w-full flex flex-col gap-[2em]"
                      >
                        <ICard
                          sx={{
                            minHeight: "20em",
                            width: { sm: "60%" },
                            margin: "auto",
                          }}
                        >
                          <>
                            <IText
                              style="title"
                              center
                              color="secondary.main"
                              className="underline"
                            >
                              {item.label}
                            </IText>
                            <Box className=" flex items-center">
                              <Box className="w-[60%] m-auto">
                                {typeof item.service == "object" ? (
                                  item.service.slice(0, 4).map((item, i) => (
                                    <IText key={i} center fm={1.5}>
                                      {i + 1}. {item}
                                    </IText>
                                  ))
                                ) : (
                                  <IText center fm={1.5}>
                                    {item.service}
                                  </IText>
                                )}
                              </Box>
                            </Box>
                          </>
                        </ICard>
                      </Box>
                      <ITextIcon bgcolor="transparent" color="primary.light">
                        View More
                      </ITextIcon>
                    </Box>
                  </IBgImage>
                </Grid>
              );
            })}
          </Grid>
        </Box>
        <Box className=" px-[1em] flex flex-col gap-8">
          <IText style="title" center>
            Lets Get Stated
          </IText>
          <IText center>
            Request our services to day, we are here for you!.
          </IText>
          <Box className="">
            <IForm formInput={formInput} message="Service"></IForm>
          </Box>
        </Box>
      </>
    </ISection>
  );
};

export default ServiceSection;
