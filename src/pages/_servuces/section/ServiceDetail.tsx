import { useRef, useState } from "react";
import {
  IForm,
  IImage,
  ICard,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import type { FormImputProps } from "../../../iui/i-material";
import { Box, Grid } from "@mui/material";
import { CheckCircle, Email, LocationOn, Phone } from "@mui/icons-material";
import { motion } from "framer-motion";

export type ServiceItem = {
  label: string;
  service: string | string[]; // one text or a list of texts
  img?: string;
};

interface ServiceProps {
  list: ServiceItem[];
}

// TODO: replace these with your real contact details
const contactInfo = [
  { icon: <Phone />, label: "Phone", value: "+265 882 968 479" },
  {
    icon: <Email />,
    label: "Email",
    value: "geocartspatialsolutions@gmail.com",
  },
  { icon: <LocationOn />, label: "Location", value: "Blantyre, Malawi" },
];

const formInput: FormImputProps = [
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
    fieldText: "Email Address",
    xs: 12,
  },
  {
    name: "message",
    placeholder: "Tell us what you need...",
    type: "text",
    required: true,
    fieldText: "Message",
    xs: 12,
    multiline: true,
    rows: 4,
  },
];

const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });

const ServiceSection = ({ list }: ServiceProps) => {
  const formRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState("");

  // "Request this service" -> remember the service, then jump to the form
  const requestService = (label: string) => {
    setSelected(label);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <ISection title="Services" disableGitter>
      <>
        {/* ---------- Intro + quick links ---------- */}
        <Box className="px-[1em] flex flex-col gap-[1em]">
          <IText style="title">Our Services</IText>
          <IText>
            Choose a service to see what we offer, or jump straight to a
            request.
          </IText>
          <Box className="flex flex-wrap gap-[0.5em]">
            {list.map((item, i) => (
              <ITextIcon
                key={item.label}
                disableStyle
                bolder
                textcolor="primary.light"
                onClick={() => scrollToId(`service-${i}`)}
              >
                {item.label}
              </ITextIcon>
            ))}
          </Box>
        </Box>

        {/* ---------- One block per service ---------- */}
        <Box>
          {list.map((item, i) => {
            const points = Array.isArray(item.service)
              ? item.service.slice(0, 6)
              : [item.service];
            const flipped = i % 2 === 1;

            return (
              <Box
                key={item.label}
                id={`service-${i}`}
                component={motion.div}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                className="px-[1em] py-[3em]"
                sx={{
                  borderBottom: "0.5px solid #00b7f942",
                  scrollMarginTop: "1em",
                }}
              >
                <Grid container spacing={{ xs: 3, md: 6 }} alignItems="center">
                  <Grid
                    size={{ xs: 12, md: 5 }}
                    sx={{ order: { xs: 1, md: flipped ? 2 : 1 } }}
                  >
                    <IImage src={item.img} />
                  </Grid>

                  <Grid
                    size={{ xs: 12, md: 7 }}
                    sx={{ order: { xs: 2, md: flipped ? 1 : 2 } }}
                  >
                    <IText style="title" color="primary.main">
                      {String(i + 1).padStart(2, "0")} {item.label}
                    </IText>

                    <Box className="flex flex-col gap-[0.2em] py-[0.5em]">
                      {points.map((point, j) => (
                        <Box key={j} className="flex gap-[0.8em] items-start">
                          <CheckCircle
                            color="primary"
                            fontSize="small"
                            sx={{ mt: "0.6em", flexShrink: 0 }}
                          />
                          <IText fx={1}>{point}</IText>
                        </Box>
                      ))}
                    </Box>

                    <Box className="pt-[1em]">
                      <ITextIcon onClick={() => requestService(item.label)}>
                        Request this service
                      </ITextIcon>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            );
          })}
        </Box>

        {/* ---------- Form + contact details ---------- */}
        <Box
          ref={formRef}
          className="px-[1em] pb-[2em]"
          sx={{ scrollMarginTop: "1em" }}
        >
          <Box className="flex flex-col gap-[0.5em] pb-[1em]">
            <IText style="title" center>
              Lets Get Started
            </IText>
            <IText center>
              {selected
                ? `You are requesting: ${selected}`
                : "Request our services today, we are here for you!"}
            </IText>
          </Box>

          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 7 }}>
              <IForm
                formInput={formInput}
                message="Service"
                hiddenFields={{ service: selected || "General inquiry" }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
              <ICard sx={{ m: 0 }}>
                <Box className="flex flex-col gap-[1.5em]">
                  <IText style="title" fx={1}>
                    Contact Us
                  </IText>
                  {contactInfo.map((c) => (
                    <Box
                      key={c.label}
                      className="flex gap-[1em] items-center  "
                      //sx={{ overflow: "hidden" }}
                    >
                      <Box sx={{ color: "primary.light", display: "flex" }}>
                        {c.icon}
                      </Box>
                      <Box className="flex flex-col gap-[0.2em] ">
                        <IText style="caption" sx={{ p: 0 }}>
                          {c.label}
                        </IText>
                        <IText
                          bold
                          sx={{ p: 0 }}
                          className="flex flex-wrap w-full"
                          fx={0.7}
                        >
                          {c.value}
                        </IText>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </ICard>
            </Grid>
          </Grid>
        </Box>
      </>
    </ISection>
  );
};

export default ServiceSection;

/*import {
  IBgImage,
  ICard,
  IForm,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import type { FormImputProps } from "../../../iui/i-material";
import { Box, Grid } from "@mui/material";
import { motion } from "framer-motion";

export type ServiceItem = {
  label: string;
  service: string | string[]; // one text or a list of texts
  img?: string;
};

interface ServiceProps {
  list: ServiceItem[];
}

const formInput: FormImputProps = [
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
    fieldText: "Email Address", // was "Phone Number"
    xs: 12,
  },
  {
    name: "message",
    placeholder: "Type your message...", // was an email placeholder
    type: "text",
    required: true,
    fieldText: "Message", // was "Phone Number"
    xs: 12,
    multiline: true,
    rows: 4,
  },
];

const ServiceSection = ({ list }: ServiceProps) => {
  return (
    <ISection title="Services" disableGitter>
      <>
        <Box className="">
          <IText style="title">Services List</IText>
        </Box>
        <Box className="">
          <Grid container>
            {list.map((item) => {
              return (
                <Grid key={item.label} size={12} className="">
                  <IBgImage height="100%" width="100%" img={item.img}>
                    <Box
                      className="h-[92vh] sm:h-[92dvh] px-[1em] flex flex-col py-[2em]"
                      sx={{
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
                                {Array.isArray(item.service) ? (
                                  item.service.slice(0, 4).map((text, i) => (
                                    <IText key={i} center fm={1.5}>
                                      {i + 1}. {text}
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
                      {/* ITextIcon has no `color` prop. It is `textcolor` */ /*}
                      <ITextIcon
                        bgcolor="transparent"
                        textcolor="primary.light"
                      >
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
            Lets Get Started
          </IText>
          <IText center>Request our services today, we are here for you!</IText>
          <Box className="">
            <IForm formInput={formInput} message="Service" />
          </Box>
        </Box>
      </>
    </ISection>
  );
};

export default ServiceSection;
*/
