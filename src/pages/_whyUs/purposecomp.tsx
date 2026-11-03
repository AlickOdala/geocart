import React from "react";
import {Box, Stack} from "@mui/material"
import { ICard, IText, ITextIcon } from "../../iui/i-material";
import { motion } from "framer-motion";
import { Check } from "@mui/icons-material";
import { useOutletContext } from "react-router-dom";


const Purposecomp = () => {
  const dataset = useOutletContext() as any;
    const whyUs = dataset.pages.why_choose_us;
  
    
    const size = {
      fontSize: { xs: "3em", sm: "4em" },
      color: "#f5f5f57c",
    };
  
    return (

        <>
          <Box className="flex flex-col justify-evenly items-center">
            <IText style="title" center>
              Why Choose Use
            </IText>
          </Box>
          <ICard sx={{ mx: { sm: "8em" } }}>
            <Stack
              className=" flex-wrap"
              direction="row"
              sx={{ colamnGap: 2, p: 2, justifyContent: "space-between" }}
            >
              {whyUs.map((item: string, i: number) => (
                <motion.div
                  layout
                  initial={{ x: -10, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * i }}
                  viewport={{ once: true }}
                  className=" red sm:w-[45%] w-full"
                >
                  <Box
                    component={motion.div}
                    key={i}
                    className=" flex gap-[1em] "
                  >
                    <Box
                      sx={{
                        height: { xs: "4em", sm: "6em" },
                        aspectRatio: 1 / 1,
                      }}
                    >
                      <Check sx={size} />
                    </Box>
                    <Box className="">
                      <IText  className="w-fit">
                        {item}
                      </IText>
                    </Box>
                  </Box>
                </motion.div>
              ))}
            </Stack>
          </ICard>
        </>

    );
};

export default Purposecomp;
