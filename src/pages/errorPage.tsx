import {
  Box,
  Paper,
  Typography,
  Dialog,
  IconButton,
  Grid,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import {
  isRouteErrorResponse,
  useNavigate,
  useRouteError,
} from "react-router-dom";
import { ICard, IIcon, ISection, IText } from "../iui/i-material";
import { Error, Home, LinkOff } from "@mui/icons-material";

const ErrorPage = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  let title = "Oops! Error";
  let message = "Something went Wrong!";

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      title = "404-Page not found!";
      message = "The RedApple page does not found.";
    } else {
      title = `Error  ${error.status}`;
      message = error.statusText;
    }
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <Dialog
      open
      className="h-screen "
      fullScreen
      sx={{
        "& .MuiDialog-paper": {
          bgcolor: "background.default",
          backdropFilter: "blur(2px)",
        },
      }}
    >
      {" "}
      <ISection title="Error Page">
        <Grid container className=" red p-4" spacing={2}>
          <Grid className=" flex items-center" size={{ xs: 12, sm: 3 }}>
            <Box className=" m-auto">
              <LinkOff sx={{ fontSize: "7em" }} />
            </Box>
          </Grid>
          <Grid className="" size={{ xs: 12, sm: 9 }}>
            <Box className=" m-auto flex flex-col gap-[2em]">
              <IText
                style="title"
                align="center"
                smAlign="left"
                color="white"
              >
                {title}
              </IText>
              <ICard className="min:h-[50vh]" sx={{}} direction="column">
                <>
                  <IText  color="#dfb21ff7" center smAlign="left" bold>
                    {message}
                  </IText>
                  <Box
                    className=" grow justify-around flex flex-col"
                    sx={{ flexFlow: "column" }}
                  >
                    <IText
                      style="caption"
                      color="white"
                      center
                      smAlign="left"
                    >
                      Error occured while running the page request or
                      interaction. <br /> Kindly return Home.
                    </IText>
                    <Box className=" px-2">
                      <IIcon
                        className="m-auto"
                        onClick={() => {
                          navigate("/");
                          //setOpen(!open);
                        }}
                      >
                        <Home />
                      </IIcon>
                    </Box>
                  </Box>
                </>
              </ICard>
            </Box>
          </Grid>
        </Grid>
      </ISection>
    </Dialog>
  );
};

export default ErrorPage;
