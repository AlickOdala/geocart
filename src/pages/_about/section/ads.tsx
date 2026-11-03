import React from  "react"
import {Box, Grid} from "@mui/material"
import {IText, ICard,ISection, IButton} from "../../../iui/i-material"
import {Insights, Map, School, LibraryBooks} from "@mui/icons-material"
import {useNavigate} from "react-router-dom"


const Ads = ()=>{
    const navigate = useNavigate()
    const iconSize={
        fontSize:{xs:"4em", sm:"10em"},
        color:"text.secondary"
    }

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

      const color = "primary.contrastText"
        

     return (
          <ISection title={"About Us"} 
          sx={{
        background:"linear-gradient(to bottom, #c2cfdfa9, transparent)"
      }}
      color={color}
          >  
            <>
              <Box className=" flex flex-col gap-[1em]">
                <IText style="title"  center color={color}>
                  Explore More about GeoCart Spatial Solutions.
                </IText>
                <IText color={color} center>
                  Trusted by Researchers, NGOs, Government-linked programme ans
                  Private sectors teams.
                </IText>
                <Grid
                  container
                  className=" h-auto p-[1em]"
                  spacing={{ xs: 2, sm: 4, md: 6 }}
                >
                  {aboutText.map((item, i) => (
                    <Grid key={i} size={{ xs: 6, sm: 3 }} className="p-4]">
                      <ICard sx={{ m: 0, p: 0.5 }}>
                        <Box className=" aspect-[1/1] justify-center flex flex-col items-center">
                          {item.icon}
                          <IText center fx={0.8}>
                            {item.text}
                          </IText>
                        </Box>
                      </ICard>
                    </Grid>
                  ))}
                  <Grid className="pt-[2em]  flex items-center" size={12}>
                    <IButton
                      onClick={() => navigate("about")}
                      sx={{
                        border: "1px solid",
                        borderRadius: "50px",
                        px: 2,
                        color: "primary.light",
                      }}
                      bgcolor="transparent"
                    >
                      Learn More
                    </IButton>
                  </Grid>
                </Grid>
              </Box>

            </>
          </ISection>
        );
}

export default Ads