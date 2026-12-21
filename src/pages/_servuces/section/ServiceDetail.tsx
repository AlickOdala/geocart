import { useEffect, useRef, useState } from "react";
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
import { CheckCircle } from "@mui/icons-material";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import {
  ContactMethods,
  type ContactMethod,
} from "../../_contact/pages/details";

export type ServiceItem = {
  label?: string;
  title: string;
  img: { src: string }[];
  points: { point: string; desc: string }[];
  desc: string;
};

interface ServiceProps {
  services: ServiceItem[];
  contacts: ContactMethod[];
  ref?: any;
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

const ServiceSection = ({ services, contacts, ref }: ServiceProps) => {
  const { id } = useParams();

  const formRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState("");
  // Service links put the title in the route; map each title to its section ref.
  const serviceRefs = useRef(new Map<string, HTMLDivElement>());

  useEffect(() => {
    if (!id) return;

    // Let the animated service sections mount before scrolling to the target.
    const timeout = window.setTimeout(() => {
      serviceRefs.current.get(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 200);

    return () => window.clearTimeout(timeout);
  }, [id]);

  // "Request this service" -> remember the service, then jump to the form
  const requestService = (label: string) => {
    setSelected(label);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Box ref={ref}>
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
              {services?.map((item, i) => (
                <ITextIcon
                  key={item.label}
                  disableStyle
                  bolder
                  textcolor="primary.light"
                  onClick={() => scrollToId(`${item.title}-${i}`)}
                  sx={{
                    textAlign: "center",
                    justifyContent: "center",
                    width: { xs: "100% !important", sm: "fit-content" },
                  }}
                >
                  {item.title}
                </ITextIcon>
              ))}
            </Box>
          </Box>

          {/* ---------- One block per service ---------- */}
          <Box>
            {services.map((item, i) => {
              const { title, img, desc, points } = item;
              const cover = img[0]?.src;

              const flipped = i % 2 === 1;
              return (
                <Box
                  ref={(element: HTMLDivElement | null) => {
                    if (element) serviceRefs.current.set(title, element);
                    else serviceRefs.current.delete(title);
                  }}
                  key={title}
                  id={`${title}-${i}`}
                  component={motion.div}
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="px-[1em] py-[3em]  "
                  sx={{
                    borderBottom: "0.5px solid #00b7f942",
                    scrollMarginTop: "1em",
                  }}
                >
                  <Box
                    component={Grid}
                    container
                    spacing={{ xs: 3, md: 2 }}
                    className=""
                  >
                    <Box
                      component={Grid}
                      className=""
                      size={{ xs: 12, sm: 12 }}
                    >
                      {" "}
                      <IText style="title" fm={2} color="primary.main">
                        {String(i + 1).padStart(2, "0")} {title}
                      </IText>
                    </Box>{" "}
                    {cover && (
                      <Box
                        component={Grid}
                        className=""
                        size={{ xs: 12, sm: 4 }}
                      >
                        <IImage src={cover} />
                      </Box>
                    )}
                    <Box
                      component={Grid}
                      className=" flex items-center"
                      size={{ xs: 12, sm: cover ? 8 : 12 }}
                      //sx={{ order: { xs: 1, md: flipped ? 1 : 2 } }}
                    >
                      <IText style="title">{desc}</IText>
                    </Box>
                    <Box
                      component={Grid}
                      className=""
                      size={{ xs: 12, sm: 12 }}
                    >
                      {points.map((p) => (
                        <Box
                          key={p.point}
                          className="flex gap-[0.7em] items-start"
                        >
                          <CheckCircle
                            color="primary"
                            fontSize="small"
                            sx={{ mt: "0.4em", flexShrink: 0 }}
                          />
                          <Box>
                            <IText bold fx={1}>
                              {p.point}
                            </IText>
                            <IText fx={0.95}>{p.desc}</IText>
                          </Box>
                        </Box>
                      ))}
                      <Box className="pt-[1em]">
                        <ITextIcon
                          onClick={() => requestService(item.label ?? title)}
                        >
                          Request this service
                        </ITextIcon>
                      </Box>
                    </Box>
                  </Box>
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
                    <ContactMethods contacts={contacts} expandable />
                  </Box>
                </ICard>
              </Grid>
            </Grid>
          </Box>
        </>
      </ISection>
    </Box>
  );
};

export default ServiceSection;
