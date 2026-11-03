import React from "react";
import { Box } from "@mui/material";
import { IText, ICard } from "../../../iui/i-material";

const Tearms = () => {
  return (
    <Box className=" h-screen relative flex ">
      <Box className=" m-auto h-[30rem] w-[300px] sm:w-[40%] rounded-lg shadow-2 flex relative">
        <ICard className="flex">
          <Box className=" m-auto flex" sx={{ margin: "auto" }}>
            <IText className="" style="title" color="red" center>
              The Tearms Page is Under Development.
            </IText>
          </Box>
        </ICard>
      </Box>
    </Box>
  );
};

export default Tearms;
