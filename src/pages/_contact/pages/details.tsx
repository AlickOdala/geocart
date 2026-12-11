import {
  ICard,
  IForm,
  ISection,
  IText,
  ITextIcon,
} from "../../../iui/i-material";
import { Box, Grid, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import type { formImputProps } from "../../../iui/i-material";
type contactItemProps = {
  name: string;
  icon: React.ReactElement;
  link: string;
  contact: string;
};

interface DetailProps {
  formImput: formImputProps;
  contact: contactItemProps;
  ref: any;
}

const DetailSection = ({ formImput, contact, ref }: DetailProps) => {
  const navigate = useNavigate();
  return (
    <Box ref={ref}>
      <ISection title="Contact Details">
        <>
          <IText style="title">Send to US Direct</IText>
          <IText>
            Fill the form to send us request or contact us direct thrrough on of
            our contacts.
          </IText>
          <IForm formInput={formImput} />

          <Box className="flex items-center justify-center">
            <Grid container className="" spacing={4}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <ICard>
                  <Stack spacing={4}>
                    {contact.map((item: any) => (
                      <Box className="">
                        <IText bold sx={{ lineHeight: "0.5" }}>
                          {item.name}:
                        </IText>
                        <IText>{item.contact}</IText>
                      </Box>
                    ))}
                  </Stack>
                </ICard>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <IText>
                  For More Information contact Our Support team, and find more
                  about our Team, Policy and FAQs.
                </IText>
                <Stack
                  direction="row"
                  className="flex-wrap"
                  sx={{ columnGap: 2, rowGap: 2 }}
                >
                  <ITextIcon onClick={() => navigate("faq")} disableStyle>
                    FAQs
                  </ITextIcon>
                  <ITextIcon onClick={() => navigate("faq")} disableStyle>
                    Support
                  </ITextIcon>
                  <ITextIcon onClick={() => navigate("faq")} disableStyle>
                    Policy
                  </ITextIcon>
                  <ITextIcon onClick={() => navigate("faq")} disableStyle>
                    Team
                  </ITextIcon>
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
