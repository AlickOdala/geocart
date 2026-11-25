import { Box } from "@mui/material";
import { IText, IBgImage } from "../../../iui/i-material";

interface aboutEntires {
  title: string;
  description: string;
}

interface AboutTypes {
  about: aboutEntires;
}

const Hero = ({ about }: AboutTypes) => {
  return (
    <IBgImage img="/pcmap.webp">
      <Box className="dbg h-[92dvh] pt-[40%] sm:pt-[15%] flex flex-col gap-[3em] px-[1em]">
        <IText
          style="title"
          color="secondary.main"
          center
          smAlign="left"
          fx={1.3}
        >
          {about.title}
        </IText>
        <IText
          center
          smAlign="left"
          sx={{ width: { sm: "60%" } }}
          bold
          fx={1.1}
        >
          {about.description}
        </IText>
      </Box>
    </IBgImage>
  );
};

export default Hero;
