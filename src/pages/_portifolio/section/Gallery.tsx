import { Box } from "@mui/material";
import {
  IBgImage,
  IGalleryViewer,
  ISection,
  IText,
} from "../../../iui/i-material";
import bgImage from "../../../assets/webuse/manmap.webp";

type GalleryImage = {
  id: string;
  title: string;
  src: string;
  desc?: string;
  service?: string;
};

const GallerySection = ({
  title,
  desc,
  images,
}: {
  title: string;
  desc: string;
  images: GalleryImage[];
}) => (
  <IBgImage img={bgImage} opacity={0.4} height="100%" width="100%" blur={0}>
    <ISection title={title}>
      <Box className="flex flex-col gap-[1em]">
        <IText>{desc}</IText>
        <IGalleryViewer srcset={images} /> 
      </Box>
    </ISection>
  </IBgImage>
);

export default GallerySection;
