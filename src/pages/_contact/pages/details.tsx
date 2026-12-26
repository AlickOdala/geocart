import { useState } from "react";
import { Box, Button, Collapse, Grid, Stack } from "@mui/material";
import {
  Call,
  Email,
  ExpandLess,
  ExpandMore,
  Facebook,
  LinkedIn,
  WhatsApp,
} from "@mui/icons-material";
import {
  ICard,
  IContactButton,
  IForm,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import { useNavigate } from "react-router-dom";
import type { formImputProps } from "../../../iui/i-material";
export type ContactMethod = {
  name: string;
  link: string;
  contact?: string;
};

interface DetailProps {
  formImput: formImputProps;
  contact: ContactMethod[];
  ref: any;
}

const contactIcons: Record<string, React.ReactNode> = {
  email: <Email />,
  whatsapp: <WhatsApp />,
  call: <Call />,
  facebook: <Facebook />,
  linkedin: <LinkedIn />,
};

export const ContactMethods = ({
  contacts,
  expandable = false,
}: {
  contacts: ContactMethod[];
  expandable?: boolean;
}) => {
  const [expanded, setExpanded] = useState(!expandable);

  return (
    <Stack spacing={2} alignItems="flex-start" sx={{ width: "100%" }}>
      {expandable && (
        <Button
          onClick={() => setExpanded((open) => !open)}
          endIcon={expanded ? <ExpandLess /> : <ExpandMore />}
          aria-expanded={expanded}
          sx={{ alignSelf: "flex-start" }}
        >
          {expanded ? "Hide contact details" : "Show contact details"}
        </Button>
      )}
      {contacts.map((item, index) => {
        const icon = contactIcons[item.name.toLowerCase()];

        return (
          <Box
            key={`${item.name}-${item.link}`}
            sx={{
              width: "100%",
              p: 2,
              borderRadius: 2,
              boxShadow: 2,
            }}
          >
            <Box
              sx={{
                width: "100%",
                "& > div": {
                  width: "100% !important",
                  height: "auto !important",
                  minHeight: "3.5rem",
                },
              }}
            >
              <IContactButton i={index} url={item.link}>
                <Box
                  className="flex items-center justify-start gap-[0.7em]"
                  sx={{ width: "100%", color: "primary.light" }}
                >
                  <Box
                    sx={{ display: "flex", "& svg": { fontSize: "2.5rem" } }}
                  >
                    {icon}
                  </Box>
                  <IText bold fx={1.1} sx={{ color: "text.primary" }}>
                    {item.name}
                  </IText>
                </Box>
              </IContactButton>
            </Box>
            <Collapse in={expanded} sx={{ width: "100%" }}>
              {item.contact && (
                <IText
                  sx={{
                    pt: 1,
                    overflowWrap: "anywhere",
                    textAlign: "left",
                  }}
                  fx={0.8}
                >
                  {item.contact}
                </IText>
              )}
            </Collapse>
          </Box>
        );
      })}
    </Stack>
  );
};

const DetailSection = ({ formImput, contact, ref }: DetailProps) => {
  const navigate = useNavigate();

  const links = [
    { label: "faqs", link: "/render/faq" },
    { label: "Support", link: "/render/support" },
    { label: "Policy", link: "/render/policy" },
    { label: "Team", link: "/team" },
  ];
  return (
    <Box ref={ref}>
      <ISection title="Contact Details">
        <>
          <IText style="title">Send to US Direct</IText>
          <IText>
            Fill in to get in touch with us!
          </IText>
          <IForm formInput={formImput} />

          <Box className="flex items-center justify-center">
            <Grid container className="" spacing={4}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <ICard>
                  <ContactMethods contacts={contact} expandable/>
                </ICard>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <IText>Cartography
                Cartography
                
                We design clear, accurate and visually engaging maps for reports, publications, propo...
                
                GIS Training and Capacity Building
                GIS Training and Capacity Building
                
                We deliver structured courses and workshops for organisations, institutions and group...
                
                Individualised GIS Coaching
                Individualised GIS Coaching
                
                We offer one-on-one coaching shaped around your specific needs. It suits students, re...
                
                
                  For More Information contact Our Support team, and find more
                  about our Team, Policy and FAQs.
                </IText>
                <Stack
                  direction="column"
                  className="flex-wrap"
                  sx={{ columnGap: 2, rowGap: 2 }}
                >
                  {links.map((c, i) => (
                    <ITextIcon
                      onClick={() => navigate(c.link)}
                      sx={{
                        bgcolor: "transparent",
                        color: "primary.main",
                        backdropFilter: "none",
                      }}
                      disableStyle
                    >
                      {c.label}
                    </ITextIcon>
                  ))}
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </>
      </ISection>
    </Box>
  );
};

export default DetailSection;
